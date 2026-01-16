import { useState } from "react";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import { Route, Routes } from "react-router-dom";
import About from "./Pages/About";
import Product from "./Pages/Product";
import NotFound from "./Pages/NotFound";
import Men from "./Pages/Men";
import Women from "./Pages/Women";
import Courses from "./Pages/Courses";
import CoursesDetail from "./Pages/CoursesDetail";
import Navbar2 from "./Components/Navbar2";

function App() {
  return (
    <div className="h-screen bg-black text-white">
      <Navbar />
      <Navbar2/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/courses" element={<Courses/>} />
        <Route path="/courses/:courseId"element={<CoursesDetail/>} />
        <Route path="/product" element={<Product />} > 
            <Route path="men" element={<Men/>} /> 
            <Route path="women" element={<Women/>} />
        </Route>
            
        

        
        <Route path="*" element={<NotFound/>} />

      </Routes>

      <Footer />
    </div>
  );
}

export default App;
