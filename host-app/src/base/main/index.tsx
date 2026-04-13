import { ErrorBoundary } from '../../shared';
import { App } from '../app';

export const Main = () => {
  return (
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
};
