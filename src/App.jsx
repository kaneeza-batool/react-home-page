import { useCallback, useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import Toast from "./components/Toast.jsx";
import HomePage from "./pages/HomePage.jsx";
import CataloguePage from "./pages/CataloguePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import LabsPage from "./pages/LabsPage.jsx";
import LabDetailPage from "./pages/LabDetailPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { useHashPath } from "./router.js";
import { products } from "./data/products.js";

function App() {
  const fullPath = useHashPath();
  // "/labs#week-15" -> route "/labs", anchor "week-15"
  const [path, anchor] = fullPath.split("#");

  const [cart, setCart] = useState([]); // [{ product, qty }]
  const [showCart, setShowCart] = useState(false);
  const [toast, setToast] = useState(null); // { id, text }

  // On every navigation: jump to the anchor, or to the top of the new page
  useEffect(() => {
    const target = anchor && document.getElementById(anchor);
    if (target) target.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo(0, 0);
  }, [path, anchor]);

  // Data flows down (products), events flow up (onAddToCart)
  function handleAddToCart(id) {
    const product = products.find((p) => p.id === id);
    if (!product) return;
    setCart((prev) =>
      prev.some((line) => line.product.id === id)
        ? prev.map((line) => (line.product.id === id ? { ...line, qty: line.qty + 1 } : line))
        : [...prev, { product, qty: 1 }],
    );
    setToast({ id: Date.now(), text: `Added ${product.title} to your cart` });
  }

  function handleRemove(id) {
    setCart((prev) => prev.filter((line) => line.product.id !== id));
  }

  const hideToast = useCallback(() => setToast(null), []);
  const cartCount = cart.reduce((n, line) => n + line.qty, 0);

  let page;
  if (path === "/") page = <HomePage onAddToCart={handleAddToCart} />;
  else if (path === "/catalogue") page = <CataloguePage onAddToCart={handleAddToCart} />;
  else if (path === "/about") page = <AboutPage />;
  else if (path === "/labs") page = <LabsPage />;
  else if (path.startsWith("/labs/")) page = <LabDetailPage slug={path.slice(6)} />;
  else page = <NotFoundPage />;

  return (
    <div className="site">
      <Navbar path={path} cartCount={cartCount} onOpenCart={() => setShowCart(true)} />
      <main className="site__main">{page}</main>
      <Footer />

      <CartDrawer
        show={showCart}
        onHide={() => setShowCart(false)}
        cart={cart}
        onRemove={handleRemove}
        onClear={() => setCart([])}
      />
      <Toast key={toast?.id} message={toast?.text} onDone={hideToast} />
    </div>
  );
}

export default App;
