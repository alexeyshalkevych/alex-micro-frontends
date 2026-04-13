import React from 'react';

import { lazyRemote } from '../../utils';

const RemoteHeader = lazyRemote(() => import('remote_app/Header'));
const RemoteButton = lazyRemote(() => import('remote_app/Button'));

const LoadingSpinner = () => (
  <div className="flex justify-center p-4">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
  </div>
);

export const RemoteComponentsWrapper = () => {
  return (
    <div className="p-4">
      <React.Suspense fallback={<LoadingSpinner />}>
        <RemoteHeader />
      </React.Suspense>

      <div className="mt-4">
        <React.Suspense fallback={<LoadingSpinner />}>
          <RemoteButton
            text="Remote Button"
            onClick={() =>
              alert(
                "Well done you've imported the MF remote component successfully"
              )
            }
          />
        </React.Suspense>
      </div>
    </div>
  );
};
