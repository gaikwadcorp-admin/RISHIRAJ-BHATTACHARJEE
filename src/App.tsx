// App.tsx
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Projects from "./pages/Projects";
import Unico from "./pages/Unico";
import Career from "./pages/Career";
import Blogs from "./pages/Blogs";
import Thankyou from "./pages/Thankyou";
import BlogPost from "./pages/BlogPost";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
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
    </>
  );
}

export default App;
