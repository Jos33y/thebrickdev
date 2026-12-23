/**
 * Main Entry Point
 * Renders App to DOM with providers
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App';
import { setGuideBody } from './lib/guideBodies';
import './styles/index.css';

// Create a query client with sensible defaults
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Don't refetch on window focus in development
      refetchOnWindowFocus: false,
      // Retry failed requests once
      retry: 1,
      // Consider data stale after 30 seconds
      staleTime: 30 * 1000,
    },
  },
});

// A guide's text is already on the pre-rendered page: keep it before React
// takes over, so it does not have to be downloaded again.
const guideBody = document.querySelector('[data-guide]');
if (guideBody?.innerHTML) setGuideBody(guideBody.dataset.guide, guideBody.innerHTML);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>
);
 