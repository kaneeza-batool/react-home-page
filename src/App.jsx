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
import State from "./components/State.jsx";
import DeleteUsers from "./components/week16/DeleteUsers.jsx";
import FavoriteUsers from "./components/week16/FavoriteUsers.jsx";
import UserDetails from "./components/week16/UserDetails.jsx";
import TitleCounter from "./components/week16/TitleCounter.jsx";
import CartSummary from "./components/week16/CartSummary.jsx";
import UserList from "./components/week16/UserList.jsx";
import MovieSearch from "./components/week16/MovieSearch.jsx";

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
      <State />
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

        {/* Week 16: useEffect & data fetching */}
        <LabSection id="w16-delete" title="Week 16 · Activity 1: Delete button">
          <DeleteUsers />
        </LabSection>
        <LabSection id="w16-favorite" title="Week 16 · Activity 2: Favorite toggle" alt>
          <FavoriteUsers />
        </LabSection>
        <LabSection id="w16-details" title="Week 16 · Activity 3: Select a user, show details">
          <UserDetails />
        </LabSection>
        <LabSection id="w16-title" title="Week 16 · Activity A: Title effect" alt>
          <TitleCounter />
        </LabSection>
        <LabSection id="w16-cart" title="Week 16 · Activity B: Derived total (no useEffect)">
          <CartSummary />
        </LabSection>
        <LabSection id="w16-users" title="Week 16 · Activity C: User list with search" alt>
          <UserList />
        </LabSection>
        <LabSection id="w16-movies" title="Week 16 · Homework: Debounced movie search">
          <MovieSearch />
        </LabSection>

        <About />
      </main>
      <Footer />
    </>
  );
}

export default App;
