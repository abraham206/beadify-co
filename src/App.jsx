import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import Home from "./component/Home/home";
import Contact from "./component/Contact/contact";
import Collections from "./component/Products/product";
import Footer from "./component/Footer/Footer";
import About from "./component/About/About";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Home />
      <Collections />
      <About />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
