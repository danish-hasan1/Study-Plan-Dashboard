import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import LearningHub from "./pages/LearningHub";
import CourseDetail from "./pages/CourseDetail";
import Portfolio from "./pages/Portfolio";
import ExecutiveReadiness from "./pages/ExecutiveReadiness";
import CareerRoadmap from "./pages/CareerRoadmap";
import MarketInsights from "./pages/MarketInsights";
import Resources from "./pages/Resources";
import Notes from "./pages/Notes";
import WeeklyReview from "./pages/WeeklyReview";
import QuarterlyReview from "./pages/QuarterlyReview";
import SettingsPage from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/learning" element={<LearningHub />} />
          <Route path="/course/:courseId" element={<CourseDetail />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/readiness" element={<ExecutiveReadiness />} />
          <Route path="/career" element={<CareerRoadmap />} />
          <Route path="/insights" element={<MarketInsights />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/weekly-review" element={<WeeklyReview />} />
          <Route path="/quarterly-review" element={<QuarterlyReview />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
