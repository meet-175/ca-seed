import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, RotateCcw } from 'lucide-react';

interface ChunkErrorBoundaryProps {
  children: ReactNode;
  resetKey?: string;
  label?: string;
}

interface ChunkErrorBoundaryState {
  hasError: boolean;
  errorMessage: string | null;
}

export default class ChunkErrorBoundary extends Component<
  ChunkErrorBoundaryProps,
  ChunkErrorBoundaryState
> {
  state: ChunkErrorBoundaryState = {
    hasError: false,
    errorMessage: null,
  };

  static getDerivedStateFromError(error: Error): ChunkErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unable to load this audit workbench module.',
    };
  }

  componentDidCatch(_error: Error, _errorInfo: ErrorInfo) {
    // Handled gracefully by the fallback UI below.
  }

  componentDidUpdate(prevProps: ChunkErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, errorMessage: null });
    }
  }

  handleRetry = () => {
    const msg = this.state.errorMessage ?? '';
    if (/dynamically imported module|loading chunk|chunkloaderror/i.test(msg)) {
      window.location.reload();
      return;
    }
    this.setState({ hasError: false, errorMessage: null });
  };

  handleHardRefresh = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-[#FFFDFB] p-5 sm:p-6 text-[#0F2942] shadow-sm"
        >
          <div className="flex items-start gap-3">
            <div className="mt-0.5 shrink-0 rounded-md bg-red-50 p-2 text-[#B91C1C] border border-red-100">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1 space-y-2">
              <h3 className="text-sm sm:text-base font-semibold tracking-tight text-[#0F2942]">
                {this.props.label
                  ? `Could not load ${this.props.label}`
                  : 'Could not load audit workbench'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                This usually happens after a brief connection drop or when a new version of Audit Lab is deployed. Your saved progress in this browser is unaffected.
              </p>
              {this.state.errorMessage && (
                <p className="text-[11px] font-mono text-slate-500 break-words bg-slate-50 border border-slate-200 rounded px-2.5 py-1.5">
                  {this.state.errorMessage}
                </p>
              )}
              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={this.handleRetry}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0F2942] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#173B5E] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reload Workbench
                </button>
                <button
                  type="button"
                  onClick={this.handleHardRefresh}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F2942] hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Refresh Page
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
