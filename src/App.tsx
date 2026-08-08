import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { Layout } from "./components/layout/Layout";
import { Home } from "./pages/Home";
import { Explore } from "./pages/Explore";
import { MonumentLayout } from "./pages/monuments/MonumentLayout";
import { Overview } from "./pages/monuments/Overview";
import { ReconstructionPage } from "./pages/monuments/ReconstructionPage";
import { ComparePage } from "./pages/monuments/ComparePage";
import { ConfidencePage } from "./pages/monuments/ConfidencePage";
import { EvidencePage } from "./pages/monuments/EvidencePage";
import { TimelinePage } from "./pages/monuments/TimelinePage";
import { MapPage } from "./pages/MapPage";
import { GuidePage } from "./pages/GuidePage";
import { ResearchPage } from "./pages/ResearchPage";
import { AboutPage } from "./pages/AboutPage";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { DashboardPage } from "./pages/DashboardPage";
import { NotFound } from "./pages/NotFound";

const ViewerPage = lazy(() =>
  import("./pages/monuments/ViewerPage").then((m) => ({ default: m.ViewerPage })),
);

function ViewerPageRoute() {
  return (
    <Suspense
      fallback={
        <div className="flex h-[620px] items-center justify-center">
          <div className="skeleton-line h-full w-full rounded-2xl" />
        </div>
      }
    >
      <ViewerPage />
    </Suspense>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/monuments" element={<Explore />} />
            <Route path="/monuments/:id" element={<MonumentLayout />}>
              <Route index element={<Overview />} />
              <Route path="reconstruction" element={<ReconstructionPage />} />
              <Route path="compare" element={<ComparePage />} />
              <Route path="confidence" element={<ConfidencePage />} />
              <Route path="evidence" element={<EvidencePage />} />
              <Route path="timeline" element={<TimelinePage />} />
              <Route path="3d" element={<ViewerPageRoute />} />
            </Route>
            <Route path="/map" element={<MapPage />} />
            <Route path="/guide" element={<GuidePage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/about/technology" element={<AboutPage />} />
            <Route path="/about/roadmap" element={<AboutPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
