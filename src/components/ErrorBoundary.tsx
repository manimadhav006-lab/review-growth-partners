import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('UI ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-rgp-page text-rgp-primary flex flex-col items-center justify-center px-6 text-center">
          <h1 className="font-hand text-5xl text-rgp-lime-ink mb-4">Oops! Something slipped.</h1>
          <p className="text-rgp-subtle max-w-md mb-8">
            An unexpected display issue occurred. Refresh the page or return to the Review Growth Partners homepage.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-rgp-primary px-6 py-3 rounded-full font-semibold transition cursor-pointer"
            >
              Reload Page
            </button>
            <Link
              to="/"
              onClick={() => this.setState({ hasError: false })}
              className="px-6 py-3 rounded-full border border-rgp-line text-rgp-primary font-medium hover:border-rgp-teal-ink transition"
            >
              Back Home
            </Link>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
