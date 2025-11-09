import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ContactForm from "./components/ContactForm";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <ContactForm />
      <footer className="footer">
        <p>© 2025 EZ Labs | Built by Himanshu using React.js (CRA)</p>
      </footer>
    </>
  );
}

export default App;
