import React from 'react';

export function lazyRemote<T extends React.ComponentType<any>>(
  loader: () => Promise<{ default: T }>
) {
  return React.lazy(() =>
    loader().catch((err) => {
      console.error('--| [Module Federation] Load failed:', err);

      return Promise.reject(
        new Error(
          `Failed to load remote module: ${err?.message || 'Unknown error'}`
        )
      );
    })
  );
}
