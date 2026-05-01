import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Page_2 from "./components/Page_2";
import image_2 from "./assets/image_2.png";
import Page_3 from "./components/Page_3";
import Page_4 from "./components/Page_4";
import Page_5 from "./components/Page_5";
import Page_6 from "./components/Page_6";
import Page_7 from "./components/Page_7";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Page_2 />
      <section className="next-page">
        <img src={image_2} alt="Next page" className="next-page__image" />
      </section>
      <Page_3 />
      <Page_4 />
      <Page_5 />
      <Page_6 />
      <Page_7 />
      <Footer />
    </div>
  );
}

export default App;