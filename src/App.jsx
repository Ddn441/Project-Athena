import { Navigate, Routes, Route } from "react-router-dom";
import Navbar from "./Frontend/Navbar/Navbar.jsx";
import Product from "./Frontend/Product/Product.jsx";
import Home from "./Frontend/Home/Home.jsx";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/home" element={<Home />}/>
        <Route path="/product" element={<Product />}/>
        <Route path="/contact" element={<h1 className="pt-20 text-center">CONTACT</h1>}/>
        <Route path="/career" element={<h1 className="pt-20 text-center">CARRIER</h1>}/>
        <Route path="/about" element={<h1 className="pt-20 text-center">ABOUT</h1>}/>
      </Routes>
    </div>
  );
}

export default App;