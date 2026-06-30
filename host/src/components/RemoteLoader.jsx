import { Suspense } from "react";
import ErrorBoundary from "./ErrorBoundary";

/**
 * One place to compose the two things every remote mount needs:
 *  - ErrorBoundary  → contains failures
 *  - Suspense       → shows a skeleton while the remoteEntry + chunk download
 */
export default function RemoteLoader({ name, children, skeleton }) {
  return (
    <ErrorBoundary name={name}>
      <Suspense fallback={skeleton || <DefaultSkeleton label={name} />}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
}

function DefaultSkeleton({ label }) {
  return (
    <div className="skeleton" role="status" aria-live="polite">
      <span className="skeleton-spinner" />
      Loading {label}…
    </div>
  );
}
