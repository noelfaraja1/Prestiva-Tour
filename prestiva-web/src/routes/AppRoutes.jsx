import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.jsx';
import AuthLayout from '../layouts/AuthLayout.jsx';
import { useApp } from '../context/AppContext.jsx';
import { LogoMark } from '../components/common/Logo.jsx';

// Pages are code-split so each route only downloads what it needs.
const Home = lazy(() => import('../pages/Home/HomePage.jsx'));
const Explore = lazy(() => import('../pages/Explore/ExplorePage.jsx'));
const DestinationDetail = lazy(() => import('../pages/Explore/DestinationDetailPage.jsx'));
const Events = lazy(() => import('../pages/Events/EventsPage.jsx'));
const EventDetail = lazy(() => import('../pages/Events/EventDetailPage.jsx'));
const Accommodation = lazy(() => import('../pages/Accommodation/AccommodationPage.jsx'));
const PropertyDetail = lazy(() => import('../pages/Accommodation/PropertyDetailPage.jsx'));
const Transport = lazy(() => import('../pages/Transport/TransportPage.jsx'));
const Experiences = lazy(() => import('../pages/Experiences/ExperiencesPage.jsx'));
const Packages = lazy(() => import('../pages/Packages/PackagesPage.jsx'));
const Investment = lazy(() => import('../pages/Investment/InvestmentPage.jsx'));
const Advertising = lazy(() => import('../pages/Advertising/AdvertisingPage.jsx'));
const Partnerships = lazy(() => import('../pages/Partnerships/PartnershipsPage.jsx'));
const About = lazy(() => import('../pages/About/AboutPage.jsx'));
const Contact = lazy(() => import('../pages/Contact/ContactPage.jsx'));
const Search = lazy(() => import('../pages/Search/SearchPage.jsx'));
const Legal = lazy(() => import('../pages/NotFound/LegalPage.jsx'));
const NotFound = lazy(() => import('../pages/NotFound/NotFoundPage.jsx'));

const Login = lazy(() => import('../pages/Auth/LoginPage.jsx'));
const Register = lazy(() => import('../pages/Auth/RegisterPage.jsx'));
const ForgotPassword = lazy(() => import('../pages/Auth/ForgotPasswordPage.jsx'));
const ResetPassword = lazy(() => import('../pages/Auth/ResetPasswordPage.jsx'));
const VerifyEmail = lazy(() => import('../pages/Auth/VerifyEmailPage.jsx'));

const CustomerDashboard = lazy(() => import('../dashboards/Customer/CustomerDashboard.jsx'));
const BusinessDashboard = lazy(() => import('../dashboards/Business/BusinessDashboard.jsx'));
const AdminDashboard = lazy(() => import('../dashboards/Admin/AdminDashboard.jsx'));

function PageLoader() {
  return (
    <div className="grid min-h-svh place-items-center bg-white" role="status" aria-label="Loading">
      <div className="flex flex-col items-center gap-4">
        <LogoMark className="size-14 animate-float" />
        <div className="h-1 w-40 overflow-hidden rounded-full bg-line"><div className="skeleton h-full w-full !rounded-full" /></div>
      </div>
    </div>
  );
}

/** Redirects to login when signed out, or to the right dashboard when the role does not match. */
function RequireRole({ roles, children }) {
  const { user } = useApp();
  const location = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (!roles.includes(user.role)) return <Navigate to={user.role === 'admin' ? '/admin' : user.role === 'business' ? '/partner' : '/account'} replace />;
  return children;
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="explore" element={<Explore />} />
          <Route path="explore/:slug" element={<DestinationDetail />} />
          <Route path="events" element={<Events />} />
          <Route path="events/:slug" element={<EventDetail />} />
          <Route path="accommodation" element={<Accommodation />} />
          <Route path="accommodation/:slug" element={<PropertyDetail />} />
          <Route path="transport" element={<Transport />} />
          <Route path="experiences" element={<Experiences />} />
          <Route path="packages" element={<Packages />} />
          <Route path="investment" element={<Investment />} />
          <Route path="advertising" element={<Advertising />} />
          <Route path="business" element={<Partnerships />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="search" element={<Search />} />
          <Route path="privacy" element={<Legal kind="privacy" />} />
          <Route path="terms" element={<Legal kind="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="reset-password" element={<ResetPassword />} />
          <Route path="verify-email" element={<VerifyEmail />} />
        </Route>

        <Route path="account/*" element={<RequireRole roles={['customer']}><CustomerDashboard /></RequireRole>} />
        <Route path="partner/*" element={<RequireRole roles={['business']}><BusinessDashboard /></RequireRole>} />
        <Route path="admin/*" element={<RequireRole roles={['admin']}><AdminDashboard /></RequireRole>} />
      </Routes>
    </Suspense>
  );
}
