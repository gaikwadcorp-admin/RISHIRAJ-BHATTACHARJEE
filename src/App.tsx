// App.tsx
import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Lazy load all route components for code splitting
const Home = lazy(() => import("./pages/Home"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const Projects = lazy(() => import("./pages/Projects"));
const Unico = lazy(() => import("./pages/Unico"));
const Career = lazy(() => import("./pages/Career"));
const Blogs = lazy(() => import("./pages/Blogs"));
const Thankyou = lazy(() => import("./pages/Thankyou"));
const BlogPost = lazy(() => import("./pages/BlogPost"));

function App() {
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/career" element={<Career />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:slug" element={<BlogPost />} />
          <Route path="/unico" element={<Unico />} />
          <Route path="/thankyou" element={<Thankyou />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
