import React from "react";

const Navbar = ({ current, setCurrent }) => (
  <nav className="flex justify-center items-center bg-yellow-200 py-4">
    <button className={`px-4 py-2 rounded-l-full ${current === "home" ? "bg-red-400 text-white" : "bg-yellow-100"}`} onClick={() => setCurrent("home")}>Home</button>
    <button className={`px-4 py-2 ${current === "portfolio" ? "bg-red-400 text-white" : "bg-yellow-100"}`} onClick={() => setCurrent("portfolio")}>Portofolio</button>
    <button className={`px-4 py-2 rounded-r-full ${current === "contact" ? "bg-red-400 text-white" : "bg-yellow-100"}`} onClick={() => setCurrent("contact")}>Contact</button>
  </nav>
);

export default Navbar; 