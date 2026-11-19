import About from "./components/About.jsx";
import BrokenCounter from "./components/BrokenCounter.jsx";
import ButtonShowcase from "./components/ButtonShowcase.jsx";
import Counter from "./components/Counter.jsx";
import FrozenInput from "./components/FrozenInput.jsx";
import LabSection from "./components/LabSection.jsx";
import MultiStepForm from "./components/MultiStepForm.jsx";
import SearchBox from "./components/SearchBox.jsx";
import SignupForm from "./components/SignupForm.jsx";
import TodoApp from "./components/TodoApp.jsx";
import Features from "./components/Features.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import KeyExperiment from "./components/KeyExperiment.jsx";
import Navbar from "./components/Navbar.jsx";
import Products from "./components/Products.jsx";
import Testimonials from "./components/Testimonials.jsx";
import { products } from "./data/products.js";

function App() {
  // Data flows down (products), events flow up (onAddToCart)
  function handleAddToCart(id) {
    const product = products.find((p) => p.id === id);
    console.log("Adding", id, product?.title);
    alert(`Added ${product?.title ?? `product #${id}`} to your cart`);
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Products products={products} onAddToCart={handleAddToCart} />
        <Testimonials />
        <ButtonShowcase />
        <KeyExperiment />

        {/* Week 15: useState, events & controlled inputs */}
        <LabSection id="warmup" title="Warm-up: BrokenCounter (plain let)" alt>
          <BrokenCounter />
        </LabSection>
        <LabSection id="counter" title="Counter with useState">
          <Counter />
        </LabSection>
        <LabSection id="search" title="Controlled input: SearchBox" alt>
          <SearchBox />
        </LabSection>
        <LabSection id="signup" title="Sign up">
          <SignupForm />
        </LabSection>
        <LabSection id="frozen" title="Input without onChange" alt>
          <FrozenInput />
        </LabSection>
        <LabSection id="todo" title="To-do list">
          <TodoApp />
        </LabSection>
        <LabSection id="multistep" title="Multi-step registration" alt>
          <MultiStepForm />
        </LabSection>

        <About />
      </main>
      <Footer />
    </>
  );
}

export default App;
