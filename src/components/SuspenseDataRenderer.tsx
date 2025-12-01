import { Suspense, type PropsWithChildren } from 'react';
import ErrorBoundary from './ErrorBoundary';

export default function SuspenseDataRenderer({ children }: PropsWithChildren) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ErrorBoundary fallback={<div>Something went wrong</div>}>
        {children}
      </ErrorBoundary>
    </Suspense>
  );
}
