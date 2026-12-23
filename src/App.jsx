/**
 * App - Main Application Component
 *
 * Routes:
 * - / : Public portfolio site
 * - /invoice/:token : Public invoice preview (client-facing, no auth)
 * - /portal/* : Private admin portal
 */

import { useEffect, useLayoutEffect, useRef, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigationType, Navigate } from 'react-router-dom';
import NotFound from './pages/NotFound';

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

// Where the visitor was on each page, for the browser's back button
const places = new Map();

// On route change: go to the #section in the address, or to the top.
// With the back button: to where the visitor was.
const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();
  const goingBack = useNavigationType() === 'POP';
  const last = useRef(null);
  const place = `${key} ${pathname}${hash}`;

  useLayoutEffect(() => {
    const samePage = last.current === pathname + hash;
    const firstPage = last.current === null;
    last.current = pathname + hash;

    if (goingBack && places.has(place)) {
      window.scrollTo({ top: places.get(place), behavior: 'instant' });
      return;
    }
    // A topic chosen in a list stays on the same page. A section link can be pressed again.
    if (samePage && !hash) return;
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else if (!firstPage) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [place, pathname, hash, goingBack]);

  // While the site is open, only the code above moves the page: the browser would
  // also try, and glide to the #section. On a reload the browser may do it.
  useEffect(() => {
    const browser = window.history;
    browser.scrollRestoration = 'manual';
    const giveBack = () => (browser.scrollRestoration = 'auto');
    window.addEventListener('pagehide', giveBack);
    return () => window.removeEventListener('pagehide', giveBack);
  }, []);

  // A layout effect, so it stops listening before the next page moves to its top
  useLayoutEffect(() => {
    const remember = () => places.set(place, window.scrollY);
    window.addEventListener('scroll', remember, { passive: true });
    return () => window.removeEventListener('scroll', remember);
  }, [place]);

  return null;
};

function App() {
  return (
    <>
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

          {/* Anything else (server.js answers 404) */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </>
  );
}

export default App;
