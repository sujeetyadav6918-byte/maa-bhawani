import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import React from "react";
import About from "./components/About";
import "./App.css"
import NotFound from "./components/NoteFound";
import Index from "./components/Index";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/index" element={<Index />} />     
        <Route path="/about" element={<About />} />

        <Route path="/Notfound" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
