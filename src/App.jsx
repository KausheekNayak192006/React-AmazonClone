import { useState, useEffect, useRef, useCallback } from "react";
import emailjs from '@emailjs/browser';

// ==================== STYLES ====================
const styles = `
  @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css');

  * {
    margin: 0;
    font-family: Arial, sans-serif;
    box-sizing: border-box;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes slideIn {
    from { transform: translateX(400px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(400px); opacity: 0; }
  }

  /* NAVBAR */
  .navbar {
    height: 60px;
    width: 100%;
    background-color: rgb(30, 48, 69);
    color: white;
    display: flex;
    align-items: center;
    justify-content: space-evenly;
    position: relative;
  }
  .navlogo { height: 50px; width: 100px; }
  .logo {
    background-image: url('https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/2560px-Amazon_logo.svg.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    height: 50px;
    width: 100%;
    filter: brightness(0) invert(1);
  }
  .border {
    border: 2px solid transparent;
    padding: 5px;
    cursor: pointer;
  }
  .border:hover { border: 2px solid white; }
  .Add-first { color: #cccccc; font-size: 0.85rem; margin-left: 15px; }
  .Add-sec { font-size: 1rem; margin-left: 15px; font-weight: bold; }
  .navaddressicon { display: flex; }
  .navaddress { margin-left: 5px; }

  /* SEARCH */
  .navsearch {
    display: flex;
    justify-content: space-evenly;
    width: 620px;
    height: 40px;
    background-color: white;
    border-radius: 4px;
  }
  .navsearch:hover { border: 3px solid #febd69; }
  .selectselect {
    background-color: #f3f3f3;
    width: 50px;
    text-align: center;
    border-top-left-radius: 4px;
    border-bottom-left-radius: 4px;
    border: none;
    cursor: pointer;
  }
  .searchsearch {
    width: 100%;
    border: none;
    padding: 0 10px;
    font-size: 16px;
  }
  .searchsearch:focus { outline: none; }
  .searchicon {
    width: 45px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 1.5rem;
    background-color: #febd69;
    border-bottom-right-radius: 4px;
    border-top-right-radius: 4px;
    color: #0f1111;
    cursor: pointer;
  }
  .searchicon:hover { background-color: #f3a847; }

  /* COUNTRY */
  .country { width: 60px; display: flex; justify-content: space-evenly; align-items: center; }
  .conlogo { width: 10px; }
  .context { width: 30px; display: flex; align-items: center; }

  /* ACCOUNT / CART */
  .nav-span { font-size: 0.7rem; color: #cccccc; }
  .navsecond { font-size: 0.85rem; font-weight: 700; }
  .cart-icon { font-size: 30px; }
  .cart {
    font-size: 0.85rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .cart-wrapper { position: relative; }
  .cart-count {
    position: absolute;
    background: #f08804;
    color: white;
    border-radius: 50%;
    width: 18px;
    height: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    top: -8px;
    left: 12px;
  }

  /* PANEL */
  .panel {
    height: 40px;
    background-color: #222f3d;
    display: flex;
    color: white;
    align-items: center;
    justify-content: space-evenly;
    text-align: left;
  }
  .panel-all { padding: 8px; cursor: pointer; }
  .panel-all:hover { background-color: #37475a; }
  .panel-opps p { display: inline; margin-left: 15px; cursor: pointer; padding: 5px; }
  .panel-opps p:hover { text-decoration: underline; }
  .panel-opps { width: 70%; font-size: 14px; }
  .panel-deals { font-size: 1.1rem; font-weight: 700; }
  .deal-text { transition: opacity 0.3s ease; }

  /* HERO / CAROUSEL */
  .hero-section {
    position: relative;
    height: 500px;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    overflow: hidden;
  }
  .carousel-container {
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 100%;
    overflow: hidden;
  }
  .carousel-slide {
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 100%;
    opacity: 0;
    transition: opacity 1s ease-in-out;
  }
  .carousel-slide.active { opacity: 1; }
  .carousel-slide img { width: 100%; height: 100%; object-fit: cover; }
  .carousel-btn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background-color: rgba(255,255,255,0.8);
    border: none;
    padding: 15px 20px;
    cursor: pointer;
    font-size: 24px;
    color: #0f1111;
    transition: all 0.3s ease;
    z-index: 10;
  }
  .carousel-btn:hover {
    background-color: rgba(255,255,255,1);
    transform: translateY(-50%) scale(1.1);
  }
  .carousel-btn.prev { left: 20px; }
  .carousel-btn.next { right: 20px; }
  .carousel-indicators {
    position: absolute;
    bottom: 80px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 10px;
    z-index: 10;
  }
  .indicator {
    width: 12px; height: 12px;
    border-radius: 50%;
    background-color: rgba(255,255,255,0.5);
    cursor: pointer;
    transition: all 0.3s ease;
    border: none;
  }
  .indicator:hover { background-color: rgba(255,255,255,0.8); }
  .indicator.active { background-color: #fff; width: 30px; border-radius: 6px; }
  .hero-msg {
    position: relative;
    z-index: 5;
    font-size: 0.85rem;
    background-color: white;
    color: black;
    height: 40px;
    width: 80%;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 20px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  }
  .hero-msg a { color: #007185; margin-left: 5px; }
  .hero-msg a:hover { color: #c7511f; text-decoration: underline; }

  /* SHOP SECTION */
  .shop-section {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-evenly;
    background-color: #e2e7e6;
    padding: 20px 0;
  }
  .box {
    height: 420px;
    width: 23%;
    background-color: white;
    padding: 20px;
    margin-top: 15px;
    cursor: pointer;
    transition: all 0.3s ease;
    animation: fadeIn 0.6s ease-in-out;
  }
  .box:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: 0 10px 20px rgba(0,0,0,0.2);
  }
  .box-content h2 { font-size: 21px; margin-bottom: 10px; }
  .box-img {
    height: 300px;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    margin-top: 1rem;
    margin-bottom: 1rem;
  }
  .box-content p { color: #007185; font-size: 13px; font-weight: 500; }
  .box-content p:hover { color: #c7511f; text-decoration: underline; }

  /* CONTACT SECTION */
  .contact-section {
    background: linear-gradient(135deg, #232f3e 0%, #131921 100%);
    padding: 80px 20px;
    color: white;
  }
  .contact-container { max-width: 1200px; margin: 0 auto; }
  .contact-title { font-size: 2.5rem; text-align: center; margin-bottom: 15px; color: #febd69; }
  .contact-subtitle {
    text-align: center; font-size: 1.1rem; color: #ddd;
    margin-bottom: 50px; max-width: 700px;
    margin-left: auto; margin-right: auto;
  }
  .contact-form {
    background-color: rgba(255,255,255,0.95);
    padding: 40px;
    border-radius: 10px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.3);
    max-width: 700px;
    margin: 0 auto;
  }
  .form-group { margin-bottom: 25px; }
  .form-group label {
    display: block; margin-bottom: 8px;
    font-weight: bold; color: #0f1111; font-size: 0.95rem;
  }
  .form-group input,
  .form-group select,
  .form-group textarea {
    width: 100%; padding: 12px 15px;
    border: 2px solid #ddd; border-radius: 5px;
    font-size: 1rem; font-family: Arial, sans-serif;
    transition: all 0.3s ease;
  }
  .form-group input:focus,
  .form-group select:focus,
  .form-group textarea:focus {
    outline: none;
    border-color: #febd69;
    box-shadow: 0 0 0 3px rgba(254,189,105,0.2);
  }
  .form-group textarea { resize: vertical; min-height: 120px; }
  .submit-btn {
    width: 100%; padding: 15px;
    background: linear-gradient(135deg, #febd69 0%, #f3a847 100%);
    color: #0f1111; border: none; border-radius: 5px;
    font-size: 1.1rem; font-weight: bold;
    cursor: pointer; transition: all 0.3s ease;
    display: flex; align-items: center; justify-content: center; gap: 10px;
  }
  .submit-btn:hover {
    background: linear-gradient(135deg, #f3a847 0%, #e09537 100%);
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(254,189,105,0.4);
  }

  /* FOOTER */
  .footpanel1 {
    background-color: #37475A; color: white;
    height: 50px; display: flex;
    justify-content: center; align-items: center;
    font-size: 0.9rem; cursor: pointer;
    transition: background-color 0.3s ease;
  }
  .footpanel1:hover { background-color: #485769; }
  .footpanel2 {
    background-color: #232f3e; color: white;
    min-height: 400px; display: flex;
    justify-content: space-evenly; padding: 40px 20px;
    flex-wrap: wrap;
  }
  .footpanel2 ul { list-style: none; margin-top: 20px; }
  .footpanel2 ul p { font-weight: bold; font-size: 1rem; margin-bottom: 15px; }
  .foot-link {
    display: block; font-size: 0.85rem; margin-top: 10px;
    color: #ddd; text-decoration: none; cursor: pointer;
    transition: color 0.3s ease; background: none; border: none;
  }
  .foot-link:hover { color: #febd69; text-decoration: underline; }
  .footpanel3 {
    height: 70px; background-color: #232f3e; color: white;
    border-top: 1px solid #3a4553;
    display: flex; justify-content: center; align-items: center;
  }
  .logofoot {
    background-image: url('https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/2560px-Amazon_logo.svg.png');
    background-size: contain; background-repeat: no-repeat; background-position: center;
    height: 50px; width: 100px; cursor: pointer; filter: brightness(0) invert(1);
  }
  .panel4 { background-color: #131921; color: white; text-align: center; padding: 30px 20px; }
  .pages { padding: 10px; display: flex; justify-content: center; gap: 30px; flex-wrap: wrap; }
  .pages a { color: #ddd; font-size: 0.8rem; text-decoration: none; cursor: pointer; }
  .pages a:hover { color: #febd69; text-decoration: underline; }
  .copyright { padding: 15px; color: #ddd; font-size: 0.8rem; }

  /* NOTIFICATION */
  .notification {
    position: fixed; top: 80px; right: 20px;
    background: #232f3e; color: white;
    padding: 15px 25px; border-radius: 5px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    z-index: 9999; animation: slideIn 0.5s ease;
  }
  .notification.hiding { animation: slideOut 0.5s ease; }

  /* RESPONSIVE */
  @media (max-width: 992px) {
    .navbar { flex-wrap: wrap; padding: 10px 0; height: auto; }
    .navsearch { width: 90%; order: 4; margin: 10px auto; }
    .box { width: 45%; }
    .hero-section { height: 400px; }
    .carousel-btn { padding: 10px 15px; font-size: 20px; }
    .carousel-btn.prev { left: 10px; }
    .carousel-btn.next { right: 10px; }
  }
  @media (max-width: 600px) {
    .navbar { flex-wrap: wrap; height: auto; padding: 10px 5px; }
    .navaddress, .country, .nav-signin, .nav-return { display: none; }
    .navsearch { width: 95%; margin: 10px auto; order: 4; }
    .box { width: 95%; }
    .hero-section { height: 300px; }
    .carousel-btn { padding: 8px 12px; font-size: 16px; }
    .carousel-indicators { bottom: 60px; }
    .indicator { width: 8px; height: 8px; }
    .indicator.active { width: 20px; }
    .hero-msg { font-size: 0.75rem; height: auto; padding: 10px; text-align: center; width: 90%; }
    .contact-title { font-size: 2rem; }
    .contact-form { padding: 25px; }
    .footpanel2 { flex-direction: column; align-items: center; text-align: center; }
    .footpanel2 ul { width: 100%; }
    .pages { flex-direction: column; gap: 10px; }
  }
`;

// ==================== DATA ====================
const carouselImages = [
  { src: "https://images-eu.ssl-images-amazon.com/images/G/31/img22/Wireless/devjyoti/GW/Uber/Nov/D103625178_DesktopTallHero_3000x1200._CB542180708_.jpg", alt: "Wireless Devices Sale" },
  { src: "https://images-eu.ssl-images-amazon.com/images/G/31/INSLGW/af_pc_2x._CB792409181_.jpg", alt: "Amazon Fashion" },
  { src: "https://images-eu.ssl-images-amazon.com/images/G/31/OHL/24/BAU/feb/PC_hero_1_2x_1._CB582889946_.jpg", alt: "Home Essentials" },
  { src: "https://www.polytechnichub.com/wp-content/uploads/2017/04/Electronic.jpg", alt: "Electronics" },
  { src: "https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/Appliances-QC-PC-372x232----B08RDL6H79._SY232_CB667322346_.jpg", alt: "Appliances" },
];

const shopBoxes = [
  { category: "gaming", title: "Gaming Accessories", img: "https://english.cdn.zeenews.com/sites/default/files/2024/08/01/1456452-tech-talk-gaming-pc-accessories-hero-image.jpeg" },
  { category: "home", title: "Home Essentials", img: "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2024/BAU2024Sept/CleaningTool_1x._SY116_CB563137408_.jpg" },
  { category: "fashion", title: "Fashion", img: "https://images-na.ssl-images-amazon.com/images/G/01/AMAZON_FASHION/2022/SITE_FLIPS/SPR_22/GW/DQC/DQC_APR_TBYB_W_SHOES_1x._SY116_CB624172947_.jpg" },
  { category: "home-new", title: "New Arrivals at Home", img: "https://images-na.ssl-images-amazon.com/images/G/01/DiscoTec/2024/HomeLifestyle/HomeSummerFlip/Homepage/QuadCards/Home_Flip_Summer_2024_315_HP_NewArrivals_QuadCard_D_01_1x._SY116_CB555960040_.jpg" },
  { category: "kitchen", title: "Kitchen Ware", img: "https://m.media-amazon.com/images/I/313wAT6Iy2L._SY160_.jpg" },
  { category: "furniture", title: "Refresh Your Space", img: "https://images-na.ssl-images-amazon.com/images/G/01/launchpad/2023/Gateway/January/DesktopQuadCat_186x116_LP-HP_B08MYX5Q2W_01.23._SY116_CB619238939_.jpg" },
  { category: "toys", title: "Toys", img: "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Events/2023/EBF23/Fuji_Desktop_Single_image_EBF_1x_v3._SY304_CB573698005_.jpg" },
  { category: "watches", title: "Watches", img: "https://oliverandclarke.com/cdn/shop/collections/ROLEX_DAYTONA_RED_REVPANDA_1_DARK_BANNERCROP.jpg?v=1716509548&width=5472" },
];

const dealTexts = [
  "Shop deals in Electronics",
  "Great Indian Festival - Special Offers",
  "Fashion Sale - Up to 70% Off",
  "Home & Kitchen - Best Prices",
  "Books - Huge Discounts",
];

// ==================== NOTIFICATION COMPONENT ====================
function Notification({ message, onDone }) {
  const [hiding, setHiding] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setHiding(true), 3000);
    const t2 = setTimeout(() => onDone(), 3500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);
  return <div className={`notification${hiding ? " hiding" : ""}`}>{message}</div>;
}

// ==================== MAIN APP ====================
export default function AmazonClone() {
  const [cartCount, setCartCount] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [dealIndex, setDealIndex] = useState(0);
  const [dealVisible, setDealVisible] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [searchCategory, setSearchCategory] = useState("all");
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [secretCode, setSecretCode] = useState("");
  const autoSlideRef = useRef(null);

  // Greeting
  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good Morning, Sign in";
    if (h < 18) return "Good Afternoon, Sign in";
    return "Good Evening, Sign in";
  };

  // Notifications
  const showNotification = useCallback((msg) => {
    const id = Date.now();
    setNotifications(n => [...n, { id, msg }]);
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications(n => n.filter(x => x.id !== id));
  }, []);

  // Welcome notification
  useEffect(() => {
    const t = setTimeout(() => showNotification("🎉 Welcome to Amazon Clone!"), 1000);
    return () => clearTimeout(t);
  }, [showNotification]);

  // Carousel auto-slide
  const startAutoSlide = useCallback(() => {
    if (autoSlideRef.current) clearInterval(autoSlideRef.current);
    autoSlideRef.current = setInterval(() => {
      setCurrentSlide(s => (s + 1) % carouselImages.length);
    }, 5000);
  }, []);

  useEffect(() => {
    startAutoSlide();
    return () => clearInterval(autoSlideRef.current);
  }, [startAutoSlide]);

  const moveSlide = (dir) => {
    setCurrentSlide(s => (s + dir + carouselImages.length) % carouselImages.length);
    startAutoSlide();
  };

  const goToSlide = (i) => {
    setCurrentSlide(i);
    startAutoSlide();
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") moveSlide(-1);
      if (e.key === "ArrowRight") moveSlide(1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // Deal text rotation
  useEffect(() => {
    const t = setInterval(() => {
      setDealVisible(false);
      setTimeout(() => {
        setDealIndex(i => (i + 1) % dealTexts.length);
        setDealVisible(true);
      }, 300);
    }, 4000);
    return () => clearInterval(t);
  }, []);

  // Easter egg
  useEffect(() => {
    const handleKey = (e) => {
      setSecretCode(prev => {
        const next = (prev + e.key.toLowerCase()).slice(-10);
        if (next.includes("amazon")) {
          alert("🎉 Easter Egg Found!\n\nYou discovered the secret code!\n\n🏆 Congratulations!");
          return "";
        }
        return next;
      });
    };
    window.addEventListener("keypress", handleKey);
    return () => window.removeEventListener("keypress", handleKey);
  }, []);

  // Handlers
  const handleSearch = () => {
    if (!searchInput.trim()) { alert("⚠️ Please enter a search term"); return; }
    alert(`🔍 Searching for "${searchInput}" in ${searchCategory === "all" ? "All Categories" : searchCategory}...\n\nThis is a demo. In a real application, this would redirect to search results.`);
  };

  const handleCategory = (cat) => {
    if (window.confirm(`Would you like to add an item from ${cat} category to your cart?`)) {
      setCartCount(c => c + 1);
      showNotification("✅ Item added to cart!");
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;
    if (!name || !email || !subject || !message) { alert("⚠️ Please fill in all required fields!"); return; }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) { alert("⚠️ Please enter a valid email address!"); return; }

    emailjs.send(
      'service_1vt9pgq',
      'template_320ufoa',
      {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
      },
      'pNIOCOdJqzz_3qpAE'
    ).then(() => {
      alert(`✅ Thank you, ${name}!\n\nYour message has been sent successfully.\n\nSubject: ${subject}\n\nWe'll get back to you at ${email} soon!`);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      showNotification("✅ Message sent successfully!");
    }).catch((error) => {
      console.error('EmailJS Error:', error);
      alert("❌ Failed to send message. Please try again.");
    });
  };

  const showInfoAlert = (section) => alert(`ℹ️ ${section}\n\nThis would take you to the ${section} page.\n\nThis is a demo website.`);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <style>{styles}</style>

      {/* Notifications */}
      {notifications.map(n => (
        <Notification key={n.id} message={n.msg} onDone={() => removeNotification(n.id)} />
      ))}

      {/* HEADER */}
      <header>
        {/* NAVBAR */}
        <div className="navbar">
          <div className="navlogo border" onClick={scrollToTop}>
            <div className="logo"></div>
          </div>
          <div className="navaddress border nav-signin">
            <p className="Add-first">Deliver To</p>
            <div className="navaddressicon">
              <i className="fa-solid fa-location-dot"></i>
              <p className="Add-sec">INDIA</p>
            </div>
          </div>
          <div className="navsearch">
            <select className="selectselect" value={searchCategory} onChange={e => setSearchCategory(e.target.value)}>
              <option value="all">All</option>
              <option value="electronics">Electronics</option>
              <option value="fashion">Fashion</option>
              <option value="home">Home & Kitchen</option>
              <option value="books">Books</option>
              <option value="toys">Toys & Games</option>
            </select>
            <input
              className="searchsearch"
              placeholder="Search Amazon.in"
              type="text"
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSearch()}
            />
            <div className="searchicon border" onClick={handleSearch}>
              <i className="fa-solid fa-magnifying-glass"></i>
            </div>
          </div>
          <div className="country border nav-return">
            <div className="conlogo"><i className="fa-solid fa-indian-rupee-sign"></i></div>
            <div className="context"><p>India</p></div>
          </div>
          <div className="border nav-signin" onClick={() => alert("👤 Sign In\n\nThis is a demo website. In a real application, this would open the sign-in page.")}>
            <p><span className="nav-span">{getGreeting()}</span></p>
            <p className="navsecond">Account & Lists</p>
          </div>
          <div className="border nav-return" onClick={() => alert("📦 Returns & Orders\n\nView your order history and manage returns here.\n\nThis is a demo feature.")}>
            <p><span className="nav-span">Returns</span></p>
            <p className="navsecond">& Orders</p>
          </div>
          <div className="cart border" onClick={() => {
            if (cartCount === 0) alert("🛒 Your cart is empty!\n\nStart shopping to add items to your cart.");
            else alert(`🛒 You have ${cartCount} item(s) in your cart.`);
          }}>
            <div className="cart-wrapper">
              <i className="fa-solid fa-cart-shopping cart-icon"></i>
              <span className="cart-count">{cartCount}</span>
            </div>
            <div>Cart</div>
          </div>
        </div>

        {/* PANEL */}
        <div className="panel">
          <div className="panel-all" onClick={() => alert("☰ All Categories\n\nThis would open the categories sidebar menu.\n\nThis is a demo feature.")}>
            <i className="fa-solid fa-bars"></i> All
          </div>
          <div className="panel-opps">
            <p onClick={() => alert("🎉 Today's Deals\n\nCheck out amazing deals and limited-time offers!\n\nThis is a demo feature.")}>Today's Deals</p>
            <p onClick={() => alert("📞 Customer Service\n\nNeed help? Our customer service team is here for you 24/7!\n\nThis is a demo feature.")}>Customer Service</p>
            <p onClick={() => alert("📋 Registry\n\nCreate or find a registry for weddings, babies, and more!\n\nThis is a demo feature.")}>Registry</p>
            <p onClick={() => alert("🎁 Gift Cards\n\nPerfect for every occasion. Available in various denominations!\n\nThis is a demo feature.")}>Gift Cards</p>
            <p onClick={() => alert("💼 Sell on Amazon\n\nStart your business and reach millions of customers!\n\nThis is a demo feature.")}>Sell</p>
          </div>
          <div className="panel-deals">
            <span className="deal-text" style={{ opacity: dealVisible ? 1 : 0 }}>{dealTexts[dealIndex]}</span>
          </div>
        </div>
      </header>

      {/* HERO / CAROUSEL */}
      <div className="hero-section">
        <div
          className="carousel-container"
          onMouseEnter={() => clearInterval(autoSlideRef.current)}
          onMouseLeave={startAutoSlide}
        >
          {carouselImages.map((img, i) => (
            <div key={i} className={`carousel-slide${i === currentSlide ? " active" : ""}`}>
              <img src={img.src} alt={img.alt} />
            </div>
          ))}
          <button className="carousel-btn prev" onClick={() => moveSlide(-1)}>
            <i className="fas fa-chevron-left"></i>
          </button>
          <button className="carousel-btn next" onClick={() => moveSlide(1)}>
            <i className="fas fa-chevron-right"></i>
          </button>
          <div className="carousel-indicators">
            {carouselImages.map((_, i) => (
              <button
                key={i}
                className={`indicator${i === currentSlide ? " active" : ""}`}
                onClick={() => goToSlide(i)}
              />
            ))}
          </div>
        </div>
        <div className="hero-msg">
          <p>You are on amazon.com. You can also shop on Amazon India for millions of products with fast local delivery.
            <a href="https://www.amazon.in/?ref=aisgw_intl_stripe_in" target="_blank" rel="noreferrer">Click here to go to amazon.in</a>
          </p>
        </div>
      </div>

      {/* SHOP SECTION */}
      <div className="shop-section">
        {shopBoxes.map((box) => (
          <div key={box.category} className="box" onClick={() => handleCategory(box.category)}>
            <div className="box-content">
              <h2>{box.title}</h2>
              <div className="box-img" style={{ backgroundImage: `url('${box.img}')` }}></div>
              <p>See More</p>
            </div>
          </div>
        ))}
      </div>

      {/* CONTACT SECTION */}
      <section className="contact-section">
        <div className="contact-container">
          <h2 className="contact-title">Get In Touch With Us</h2>
          <p className="contact-subtitle">Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
          <div className="contact-form">
            <form onSubmit={handleFormSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input type="text" id="name" required placeholder="Enter your full name"
                  value={formData.name} onChange={e => setFormData(f => ({ ...f, name: e.target.value }))} />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input type="email" id="email" required placeholder="Enter your email"
                  value={formData.email} onChange={e => setFormData(f => ({ ...f, email: e.target.value }))} />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" placeholder="Enter your phone number"
                  value={formData.phone} onChange={e => setFormData(f => ({ ...f, phone: e.target.value }))} />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <select id="subject" required value={formData.subject}
                  onChange={e => setFormData(f => ({ ...f, subject: e.target.value }))}>
                  <option value="">Select a subject</option>
                  <option value="Order Related">Order Related</option>
                  <option value="Product Inquiry">Product Inquiry</option>
                  <option value="Shipping & Delivery">Shipping & Delivery</option>
                  <option value="Returns & Refunds">Returns & Refunds</option>
                  <option value="Account Issues">Account Issues</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea id="message" rows="5" required placeholder="Write your message here..."
                  value={formData.message} onChange={e => setFormData(f => ({ ...f, message: e.target.value }))} />
              </div>
              <button type="submit" className="submit-btn">
                <i className="fas fa-paper-plane"></i> Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footpanel1" onClick={scrollToTop}>Back To Top</div>
        <div className="footpanel2">
          <ul>
            <p>Get to Know Us</p>
            {["Careers","Blog","About Amazon","Investor Relations","Amazon Devices","Amazon Science"].map(l => (
              <li key={l}><button className="foot-link" onClick={() => showInfoAlert(l)}>{l}</button></li>
            ))}
          </ul>
          <ul>
            <p>Make Money with Us</p>
            {["Sell products on Amazon","Sell on Amazon Business","Sell apps on Amazon","Become an Affiliate","Advertise Your Products","Self-Publish with Us"].map(l => (
              <li key={l}><button className="foot-link" onClick={() => showInfoAlert(l)}>{l}</button></li>
            ))}
          </ul>
          <ul>
            <p>Amazon Payment Products</p>
            {["Amazon Business Card","Shop with Points","Reload Your Balance","Amazon Currency Converter"].map(l => (
              <li key={l}><button className="foot-link" onClick={() => showInfoAlert(l)}>{l}</button></li>
            ))}
          </ul>
          <ul>
            <p>Let Us Help You</p>
            {["Amazon and COVID-19","Your Account","Your Orders","Shipping Rates & Policies","Returns & Replacements","Manage Your Content and Devices"].map(l => (
              <li key={l}><button className="foot-link" onClick={() => showInfoAlert(l)}>{l}</button></li>
            ))}
          </ul>
        </div>
        <div className="footpanel3">
          <div className="logofoot" onClick={scrollToTop}></div>
        </div>
        <div className="panel4">
          <div className="pages">
            {["Conditions of Use","Privacy Notice","Consumer Health Data Privacy Disclosure","Your Ads Privacy Choices"].map(l => (
              <a key={l} onClick={() => showInfoAlert(l)}>{l}</a>
            ))}
          </div>
          <div className="copyright">© 1996-2024, Amazon.com, Inc. or its affiliates</div>
        </div>
      </footer>
    </>
  );
} 