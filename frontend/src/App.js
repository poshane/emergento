import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import FreshwaterFish from "@/pages/FreshwaterFish";
import LivePlants from "@/pages/LivePlants";
import TankSetup from "@/pages/TankSetup";
import ReptilesSmallPets from "@/pages/ReptilesSmallPets";
import Contact from "@/pages/Contact";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/fish" element={<FreshwaterFish />} />
          <Route path="/plants" element={<LivePlants />} />
          <Route path="/tank-setup" element={<TankSetup />} />
          <Route path="/reptiles" element={<ReptilesSmallPets />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
        <Toaster position="top-center" />
      </BrowserRouter>
    </div>
  );
}

export default App;
