import About from "./components/About";
import Footer from "./components/Footer";
import HomePage from "./components/HomePage";
import Navbar from "./components/Navbar";
import Products from "./components/Products";

function App() {
  return (
    <>
      <Navbar />
      <HomePage/>
      <Products/>
      <About/>
      <Footer/>
    </>
  );
}

export default App;
