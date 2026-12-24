import { Routes, Route } from "react-router-dom";
import useScrollToTop from "@/hooks/useScrollToTop.js";
import Home from "@/pages/Home/Home.jsx";
import MeetTheTeams from "@/pages/MeetTheTeams/MeetTheTeams.jsx";
import About from "@/pages/About/About.jsx";
import Events from "@/pages/Events/Events.jsx";
import CPP from "@/pages/CPP/CPP.jsx";
import CPPLearnMore from "@/pages/CPPLearnMore/CPPLearnMore.jsx";
import Opportunities from "@/pages/Opportunities/Opportunities.jsx";
import Donations from "@/pages/Donations/Donations.jsx";
import Constitution from "@/pages/Constitution/Constitution.jsx";
import Policies from "@/pages/Policies/Policies.jsx";

import AlbumCarouselDemo from "@/pages/AlbumCarouselDemo/AlbumCarouselDemo.jsx";

/*
 * AppRoutes — the single source of truth for "which URL renders which page".
 *
 * Keeping the route map here (instead of in App.jsx) means:
 *   - App.jsx stays a thin shell (later: global layout, providers, etc.)
 *   - adding a page is a one-line change in ONE predictable place
 *
 * To add a page:
 *   1. import it above
 *   2. add a <Route path="/your-path" element={<YourPage />} />
 */
function AppRoutes() {
  useScrollToTop();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/teams" element={<MeetTheTeams />} />
      <Route path="/about" element={<About />} />
      <Route path="/events" element={<Events />} />
      <Route path="/cpp" element={<CPP />} />
      <Route path="/cpp/learn-more" element={<CPPLearnMore />} />
      <Route path="/opportunities" element={<Opportunities />} />
      <Route path="/donations" element={<Donations />} />
      <Route path="/constitution" element={<Constitution />} />
      <Route path="/policies" element={<Policies />} />

      <Route path="/carousel-demo" element={<AlbumCarouselDemo />} />
      {/* catch-all: any unknown URL falls back to Home (put a real 404 here later) */}
      <Route path="*" element={<Home />} />
    </Routes>
  );
}

export default AppRoutes;
