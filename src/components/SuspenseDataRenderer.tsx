import { Suspense, type PropsWithChildren } from 'react';
import ErrorBoundary from './ErrorBoundary';
import { Outlet } from 'react-router';

export default function SuspenseDataRenderer({ children }: PropsWithChildren) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ErrorBoundary fallback={<div>Something went wrong</div>}>
        {children}
        <Outlet />
      </ErrorBoundary>
    </Suspense>
  );
}
