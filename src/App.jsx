import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Certificates from "./components/Certificates";
import Products from "./components/Products";
import Contact from "./components/Contact";
import Team from "./components/Team";
import News from "./components/News";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-white text-gray-800">
      <Header />
      <Hero />
      <About />
      <Certificates />
      <Products />
      <Contact />
      <Team />
      <News />
      <Footer />

    </div>
  );
}
