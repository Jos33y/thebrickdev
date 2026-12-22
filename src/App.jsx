/**
 * App - Main Application Component
 *
 * Routes:
 * - / : Public portfolio site
 * - /invoice/:token : Public invoice preview (client-facing, no auth)
 * - /portal/* : Private admin portal
 */

import { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { PageLoader } from './components/common';
import Home from './pages/Home';

// Public pages (home, about, legal) - also pre-rendered at build time
import { publicRoutes } from './routes/publicRoutes';

// Public invoice preview (loaded on demand: keeps the PDF code out of public pages)
const PublicInvoice = lazy(() => import('./pages/PublicInvoice'));

// Portal pages (loaded on demand: visitors to public pages never download them)
const PortalLayout = lazy(() => import('./pages/portal/PortalLayout'));
const Login = lazy(() => import('./pages/portal/Login'));
const Dashboard = lazy(() => import('./pages/portal/Dashboard'));
const Clients = lazy(() => import('./pages/portal/Clients'));
const ClientDetail = lazy(() => import('./pages/portal/ClientDetail'));
const Invoices = lazy(() => import('./pages/portal/Invoices'));
const InvoiceCreate = lazy(() => import('./pages/portal/InvoiceCreate'));
const InvoiceDetail = lazy(() => import('./pages/portal/InvoiceDetail'));
const InvoiceEdit = lazy(() => import('./pages/portal/InvoiceEdit'));
const Payments = lazy(() => import('./pages/portal/Payments'));
const PaymentCreate = lazy(() => import('./pages/portal/PaymentCreate'));
const PaymentDetail = lazy(() => import('./pages/portal/PaymentDetail'));
const PaymentEdit = lazy(() => import('./pages/portal/PaymentEdit'));
const Prospects = lazy(() => import('./pages/portal/Prospects'));
const ProspectCreate = lazy(() => import('./pages/portal/ProspectCreate'));
const ProspectDetail = lazy(() => import('./pages/portal/ProspectDetail'));
const ProspectEdit = lazy(() => import('./pages/portal/ProspectEdit'));
const ProspectsKanban = lazy(() => import('./pages/portal/ProspectsKanban'));
const Settings = lazy(() => import('./pages/portal/Settings'));
const FeeCalculator = lazy(() => import('./pages/portal/FeeCalculator'));

// On route change: go to the #section in the address, or to the top
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
};

function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
      {!isLoaded && <PageLoader onLoadComplete={() => setIsLoaded(true)} />}

      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={null}>
        <Routes>
          {/* Public Routes (see src/routes/publicRoutes.jsx) */}
          {publicRoutes.map((route) => {
            const Page = route.Component;
            return <Route key={route.path} path={route.path} element={<Page {...route.props} />} />;
          })}

          {/* Public invoice preview - shareable client-facing link */}
          <Route path="/invoice/:token" element={<PublicInvoice />} />

          {/* Portal Routes */}
          <Route path="/portal/login" element={<Login />} />

          {/* Protected Portal Routes (wrapped in PortalLayout) */}
          <Route path="/portal" element={<PortalLayout />}>
            {/* Redirect /portal to /portal/dashboard */}
            <Route index element={<Navigate to="/portal/dashboard" replace />} />

            {/* Dashboard */}
            <Route path="dashboard" element={<Dashboard />} />

            {/* Prospects (CRM) */}
            <Route path="prospects" element={<Prospects />} />
            <Route path="prospects/new" element={<ProspectCreate />} />
            <Route path="prospects/pipeline" element={<ProspectsKanban />} />
            <Route path="prospects/:id" element={<ProspectDetail />} />
            <Route path="prospects/:id/edit" element={<ProspectEdit />} />

            {/* Clients */}
            <Route path="clients" element={<Clients />} />
            <Route path="clients/:id" element={<ClientDetail />} />

            {/* Invoices */}
            <Route path="invoices" element={<Invoices />} />
            <Route path="invoices/new" element={<InvoiceCreate />} />
            <Route path="invoices/:id" element={<InvoiceDetail />} />
            <Route path="invoices/:id/edit" element={<InvoiceEdit />} />

            {/* Payments */}
            <Route path="payments" element={<Payments />} />
            <Route path="payments/new" element={<PaymentCreate />} />
            <Route path="payments/:id" element={<PaymentDetail />} />
            <Route path="payments/:id/edit" element={<PaymentEdit />} />

            {/* Fee Calculator */}
            <Route path="fee-calculator" element={<FeeCalculator />} />

            {/* Settings */}
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Catch all - redirect to home */}
          <Route path="*" element={<Home />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </>
  );
}

export default App;
