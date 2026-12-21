import { lazy, Suspense, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ReactLenis } from "lenis/react";
import type { LenisOptions } from "lenis";
import "lenis/dist/lenis.css";
import { LogoIntro } from "@/components/LogoIntro";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";

const About = lazy(() => import("./pages/About"));
const CallForPapers = lazy(() => import("./pages/CallForPapers"));
const ImportantDates = lazy(() => import("./pages/ImportantDates"));
const Committees = lazy(() => import("./pages/Committees"));
const Speakers = lazy(() => import("./pages/Speakers"));
const Registration = lazy(() => import("./pages/Registration"));
const Publication = lazy(() => import("./pages/Publication"));
const Contact = lazy(() => import("./pages/contact"));
const Gallery = lazy(() => import("./pages/Gallery"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const lenisOptions: LenisOptions = {
  autoRaf: true,
  lerp: 0.1,
  smoothWheel: true,
  anchors: true,
  prevent: (node) =>
    Boolean(
      node.closest(
        "[role='dialog'], [data-radix-scroll-area-viewport], [data-lenis-prevent]"
      )
    ),
};

const RouteFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="h-8 w-8 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
  </div>
);

const App = () => {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <ReactLenis root options={lenisOptions}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          {showIntro && <LogoIntro onComplete={() => setShowIntro(false)} />}
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<About />} />
                <Route path="/cfp" element={<CallForPapers />} />
                <Route path="/important-dates" element={<ImportantDates />} />
                <Route path="/committees" element={<Committees />} />
                <Route path="/speakers" element={<Speakers />} />
                <Route path="/registration" element={<Registration />} />
                {/* <Route path="/paper-submission" element={<PaperSubmission />} /> */}
                <Route path="/publication" element={<Publication />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ReactLenis>
  );
};

export default App;
