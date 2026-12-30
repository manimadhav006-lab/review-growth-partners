export type Certificate = { id: string; key: string; mime: string; size: number; created: string; revoked: number };
export interface CertStore {
  get(id: string): Promise<Certificate | null>;
  list(): Promise<Certificate[]>;
  add(record: Certificate, image: ArrayBuffer): Promise<boolean>;
  image(record: Certificate): Promise<ArrayBuffer | null>;
  revoke(id: string): Promise<void>;
}
export interface CertRuntime { store: CertStore; password?: string; signingKey?: string; rate: (key: string) => Promise<boolean>; }
const MAX = 8 * 1024 * 1024;
const headers = {'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff', 'X-Robots-Tag':'noindex, nofollow', 'Referrer-Policy':'no-referrer'};
const json = (body: unknown, status = 200, extra: Record<string,string> = {}) => new Response(JSON.stringify(body), {status, headers:{...headers,'Content-Type':'application/json; charset=utf-8',...extra}});
const norm = (id: unknown) => typeof id === 'string' ? id.trim().toUpperCase() : '';
const valid = (id: string) => /^[A-Z0-9][A-Z0-9/-]{2,63}$/.test(id);
const enc = new TextEncoder();
function hex(b: ArrayBuffer) {return Array.from(new Uint8Array(b), x=>x.toString(16).padStart(2,'0')).join('');}
async function mac(secret: string, data: string) {
  return hex(await crypto.subtle.sign('HMAC', await crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']),enc.encode(data)));
}
async function equal(a:string,b:string) {
  const [x,y] = await Promise.all([crypto.subtle.digest('SHA-256',enc.encode(a)),crypto.subtle.digest('SHA-256',enc.encode(b))]);
  const xx=new Uint8Array(x),yy=new Uint8Array(y); let d=0; for(let i=0;i<xx.length;i++)d|=xx[i]^yy[i]; return d===0;
}
async function authenticated(req:Request,secret:string) {
  const token=req.headers.get('Cookie')?.match(/(?:^|;\s*)rgp_cert_session=([^;]+)/)?.[1] || '';
  const parts=token.split('.'); if(parts.length!==3 || !/^\d+$/.test(parts[0]) || Number(parts[0])<Date.now() || !/^[a-f0-9]{64}$/.test(parts[2]))return false;
  return equal(parts[2],await mac(secret,parts[0]+'.'+parts[1]));
}
function cookie(value:string,age:number,secure:boolean) {
  return 'rgp_cert_session='+value+'; Path=/api/certificates; HttpOnly; SameSite=Strict; Max-Age='+age+(secure?'; Secure':'');
}
function imageType(b:Uint8Array) {
  if(b.length>=8 && [137,80,78,71,13,10,26,10].every((v,i)=>b[i]===v))return 'image/png';
  if(b.length>=4 && b[0]===255 && b[1]===216 && b[2]===255)return 'image/jpeg';
  if(b.length>=12 && String.fromCharCode(...b.slice(0,4))==='RIFF' && String.fromCharCode(...b.slice(8,12))==='WEBP')return 'image/webp';
  return '';
}
async function bounded(req:Request,max:number):Promise<ArrayBuffer> {
  const reader=req.body?.getReader(); if(!reader)throw new Error('Missing body');
  const parts:Uint8Array[]=[];let n=0;
  try {while(true){const {done,value}=await reader.read();if(done)break;n+=value.length;if(n>max){await reader.cancel();throw new Error('Too large');}parts.push(value);}}finally{reader.releaseLock();}
  const out=new Uint8Array(n);let i=0;for(const part of parts){out.set(part,i);i+=part.length;}return out.buffer;
}
async function body(req:Request) { return JSON.parse(new TextDecoder().decode(await bounded(req,2048))); }
export async function handleCertificates(req:Request,rt:CertRuntime):Promise<Response> {
  const url=new URL(req.url), route=url.pathname.replace(/^\/api\/certificates/,'');
  const ip=req.headers.get('CF-Connecting-IP') || 'local';
  const secure=url.protocol==='https:';
  if(req.method!=='GET' && req.headers.get('Origin')!==url.origin)return json({error:'Invalid request origin.'},403);
  try {
    if(route==='/verify' && req.method==='POST'){
      if(!await rt.rate('verify:'+ip))return json({error:'Too many attempts. Try again shortly.'},429);
      const id=norm((await body(req)).id);if(!valid(id))return json({error:'Enter a valid certificate number.'},400);
      const record=await rt.store.get(id);if(!record || record.revoked)return json({error:'Certificate not found or no longer valid.'},404);
      const image=await rt.store.image(record);if(!image)return json({error:'Certificate image unavailable.'},503);
      return new Response(image,{headers:{...headers,'Content-Type':record.mime,'Content-Disposition':'inline','X-Certificate-Verified':'true'}});
    }
    if(!rt.password || rt.password.length<20 || !rt.signingKey || rt.signingKey.length<32)return json({error:'Admin setup is not configured.'},503);
    if(route==='/login' && req.method==='POST'){
      if(!await rt.rate('login:'+ip))return json({error:'Too many attempts. Try again shortly.'},429);
      const pw=(await body(req)).password;
      if(typeof pw!=='string'||!await equal(pw,rt.password))return json({error:'Invalid password.'},401);
      const token=(Date.now()+21600000)+'.'+crypto.randomUUID();
      return json({ok:true},200,{'Set-Cookie':cookie(token+'.'+await mac(rt.signingKey,token),21600,secure)});
    }
    if(!await authenticated(req,rt.signingKey))return json({error:'Sign in required.'},401);
    if(route==='/logout'&&req.method==='POST')return json({ok:true},200,{'Set-Cookie':cookie('',0,secure)});
    if(route==='/list'&&req.method==='GET')return json({certificates:(await rt.store.list()).map(({id,mime,size,created,revoked})=>({id,mime,size,created,revoked}))});
    if(route==='/upload'&&req.method==='POST'){
      const id=norm(req.headers.get('X-Certificate-Id'));if(!valid(id))return json({error:'Use 3–64 letters, digits, slashes or hyphens.'},400);
      if(req.headers.get('X-Certificate-Consent')!=='yes')return json({error:'Confirm authorization to display this certificate.'},400);
      const img=await bounded(req,MAX),mime=imageType(new Uint8Array(img));
      if(!mime)return json({error:'Upload a valid PNG, JPG or WEBP image.'},400);
      const record={id,key:crypto.randomUUID(),mime,size:img.byteLength,created:new Date().toISOString(),revoked:0};
      if(!await rt.store.add(record,img))return json({error:'Certificate number already exists.'},409);
      return json({ok:true,id},201);
    }
    if(route==='/revoke'&&req.method==='POST'){
      const id=norm((await body(req)).id);if(!valid(id))return json({error:'Invalid certificate number.'},400);
      await rt.store.revoke(id);return json({ok:true});
    }
    return json({error:'Not found.'},404);
  }catch(e){if(e instanceof SyntaxError || (e instanceof Error && /Too large|Missing body/.test(e.message)))return json({error:'Invalid request or image exceeds 8 MB.'},400);console.error('Certificate API failed',e instanceof Error?e.name:'Error');return json({error:'Certificate service is temporarily unavailable.'},503);}
}

