import { Routes, Route } from "react-router-dom";
import Navbar from "./Frontend/Navbar/Navbar.jsx";
import Product from "./Frontend/Product/Product.jsx";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/home" element={<h1 className="pt-20 text-center">HOME</h1>}/>
        <Route path="/product" element={<Product />}/>
        <Route path="/contact" element={<h1 className="pt-20 text-center">CONTACT</h1>}/>
        <Route path="/career" element={<h1 className="pt-20 text-center">CARRIER</h1>}/>
        <Route path="/about" element={<h1 className="pt-20 text-center">ABOUT</h1>}/>
      </Routes>
    </div>
  );
}

export default App;