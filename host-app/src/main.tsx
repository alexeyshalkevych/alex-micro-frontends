import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Main } from './base/main';

import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Main />
  </StrictMode>
);
