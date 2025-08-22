import React from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import { Routes, Route } from "react-router-dom";  // CORRECTION ici : import des composants de react-router-dom

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Ajoute ici les autres routes si besoin */}
      </Routes>
    </>
  );
}

export default App;
