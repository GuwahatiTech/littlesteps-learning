import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected application error',
    };
  }

  componentDidCatch(error: Error) {
    console.error('LittleSteps ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FFFDF8] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-3xl bg-white border-2 border-amber-200 p-8 text-center shadow-sm space-y-4">
            <div className="text-5xl" aria-hidden="true">
              🦉
            </div>
            <h1 className="font-display text-2xl font-extrabold text-slate-900">
              Oops! Something paused
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Something went wrong while loading your learning space. Reload the page to jump right
              back in.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center px-6 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold text-sm transition-colors"
            >
              Reload LittleSteps
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
