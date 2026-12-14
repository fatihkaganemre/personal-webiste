import React from "react";
import { Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Hobbies from "./pages/Hobbies/Hobbies";
import Home from "./components/Home";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hobbies" element={<Hobbies />} />
      </Routes>
      <Analytics />
    </div>
  );
}

export default App;

