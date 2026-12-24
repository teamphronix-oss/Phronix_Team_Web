import { Suspense, lazy } from "react";
import { Navigate, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import SmoothScroll from "./components/SmoothScroll";
import ScrollToTop from "./components/ScrollToTop";
import ScrollToTopButton from "./components/ScrollToTopButton";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import ChatBotWidget from "./components/ChatBotWidget";
import PageLoader from "./components/PageLoader";
import CustomCursor from "./components/CustomCursor";
import CursorTrailBlobs from "./components/CursorTrailBlobs";

import PageMeta from "./components/PageMeta";
import useHideFabsOnScroll from "./hooks/useHideFabsOnScroll";
import Home from "./pages/Home";

// Pages load when they are opened, so the first visit downloads less.
const Services = lazy(() => import("./pages/Services"));
const Projects = lazy(() => import("./pages/Projects"));
const Downloads = lazy(() => import("./pages/Downloads"));
const ActivateDownload = lazy(() => import("./pages/ActivateDownload"));
const Clients = lazy(() => import("./pages/Clients"));
const Team = lazy(() => import("./pages/Team"));
const OngoingProjects = lazy(() => import("./pages/OngoingProjects"));
const Contact = lazy(() => import("./pages/Contact"));
const Login = lazy(() => import("./pages/Login"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Careers = lazy(() => import("./pages/Careers"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsAndConditions = lazy(() => import("./pages/TermsAndConditions"));

export default function App() {
  useHideFabsOnScroll();

  return (
    <AuthProvider>
      <SmoothScroll>
        <CursorTrailBlobs />
        <CustomCursor />
        <PageLoader />
        <PageMeta />
        <ScrollToTop />

        <Navbar />

        <main>
          <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/downloads" element={<Downloads />} />
              <Route path="/activate-download" element={<ActivateDownload />} />
              <Route path="/clients" element={<Clients />} />
              <Route path="/team" element={<Team />} />
              <Route path="/ongoing-projects" element={<OngoingProjects />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsAndConditions />} />
              <Route path="/TermsAndConditions" element={<Navigate to="/terms" replace />} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
        <ScrollToTopButton />
        <WhatsAppButton />
        <ChatBotWidget />
      </SmoothScroll>
    </AuthProvider>
  );
}