import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import { Home } from "./pages/Home";
import { Properties } from "./pages/Properties";
import { PropertyKanchipuram } from "./pages/PropertyKanchipuram";
import { PropertySharavanam } from "./pages/PropertySharavanam";
import { OurStory } from "./pages/OurStory";
import { BookNow } from "./pages/BookNow";

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      {/* @ts-expect-error - key prop is required by AnimatePresence but not present in RoutesProps */}
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/properties/kanchipuram" element={<PropertyKanchipuram />} />
        <Route path="/properties/sharavanam" element={<PropertySharavanam />} />
        <Route path="/about" element={<OurStory />} />
        <Route path="/book" element={<BookNow />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col font-sans bg-[#FBFBF9] text-brand-dark">
        <Navbar />
        <div className="flex-grow">
          <AnimatedRoutes />
        </div>
        <Footer />
      </div>
    </Router>
  );
}
