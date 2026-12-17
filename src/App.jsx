import { HashRouter, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import About from "./pages/About";
import Album from "./pages/Album";
import Gallery from "./pages/Gallery";
import Home from "./pages/Home";
import PortraitFashion from "./pages/PortraitFashion";
import ProductCommercial from "./pages/ProductCommercial";
import Services from "./pages/Services";
export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/gallery" element={<Gallery />}></Route>
          <Route path="/gallery/album" element={<Album />}></Route>
          <Route path="/gallery/product-commercial" element={<ProductCommercial />}></Route>
          <Route path="/gallery/portrait-fashion" element={<PortraitFashion />}></Route>
          <Route path="/services" element={<Services />}></Route>
        </Routes>
      </main>
      <Footer />
    </HashRouter>
  );
}