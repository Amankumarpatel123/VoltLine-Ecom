import { Component } from "react";

/**
 * Isolation boundary. In a micro-frontend system, one remote going down
 * (network blip, bad deploy) must NOT take the whole page with it. Each remote
 * is wrapped in this boundary so failures are contained and recoverable.
 */
export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Wire this to your observability stack (Sentry, Datadog, etc.).
    console.error(`[${this.props.name}] remote failed to load`, error, info);
  }

  handleRetry = () => this.setState({ hasError: false });

  render() {
    if (this.state.hasError) {
      return (
        <div className="remote-error">
          <h3>{this.props.name} is unavailable</h3>
          <p>This section failed to load. The rest of the store still works.</p>
          <button className="btn btn-ghost" onClick={this.handleRetry}>
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
