import type { Certificate, CertStore } from './certificates';
interface Statement {
  bind(...values:unknown[]):Statement;
  first<T>():Promise<T|null>;
  all<T>():Promise<{results:T[]}>;
  run():Promise<{meta:{changes:number}}>;
}
export interface CertD1 {
  prepare(sql:string):Statement;
  batch(statements:Statement[]):Promise<unknown[]>;
}
const CHUNK=512*1024;
export function createCloudCertificates(db:CertD1):CertStore {
  const get=(id:string)=>db.prepare('SELECT * FROM certificates WHERE id=?').bind(id).first<Certificate>();
  return {
    get,
    async list(){return (await db.prepare('SELECT * FROM certificates ORDER BY created DESC LIMIT 500').all<Certificate>()).results;},
    async add(r,img){
      if(await get(r.id))return false;
      const stmts=[db.prepare('INSERT INTO certificates (id,key,mime,size,created,revoked) VALUES (?,?,?,?,?,0)').bind(r.id,r.key,r.mime,r.size,r.created)];
      for(let offset=0;offset<img.byteLength;offset+=CHUNK)stmts.push(db.prepare('INSERT INTO certificate_chunks (object_key,chunk_index,bytes) VALUES (?,?,?)').bind(r.key,offset/CHUNK,img.slice(offset,offset+CHUNK)));
      try {await db.batch(stmts);return true;} catch(e){if(await get(r.id))return false;throw e;}
    },
    async image(r){
      const {results}=await db.prepare('SELECT bytes FROM certificate_chunks WHERE object_key=? ORDER BY chunk_index').bind(r.key).all<{bytes:number[]|ArrayBuffer}>();
      const out=new Uint8Array(r.size);let offset=0;
      for(const row of results){const bytes=new Uint8Array(row.bytes);if(offset+bytes.length>out.length)return null;out.set(bytes,offset);offset+=bytes.length;}
      return offset===out.length?out.buffer:null;
    },
    async revoke(id){await db.prepare('UPDATE certificates SET revoked=1 WHERE id=?').bind(id).run();}
  };
}
