import React, { lazy, Suspense } from 'react';
import { MantineProvider, Center, Loader } from '@mantine/core';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import ErrorBoundary from './components/ErrorBoundary';

// Lazy-loaded pages for code splitting
const ProductListingPage = lazy(() => import('./pages/ProductListingPage'));
const ProductDetailsPage = lazy(() => import('./pages/ProductDetailsPage'));

// Loading fallback
const LoadingFallback = () => (
  <Center style={{ width: '100%', height: '100vh' }}>
    <Loader size="xl" />
  </Center>
);

function App() {
  return (
    <ErrorBoundary>
      <MantineProvider>
        <Router>
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              <Route path="/" element={<ProductListingPage />} />
              <Route path="/product/:id" element={<ProductDetailsPage />} />
            </Routes>
          </Suspense>
        </Router>
      </MantineProvider>
    </ErrorBoundary>
  );
}

export default App;
