import { type MouseEvent, useRef, useState } from "react";
import { useRevealSection } from "../hooks/useScrollReveal";

type Category = "all" | "cakes" | "pastries" | "cookies" | "breads";

interface MenuItem {
  name: string;
  desc: string;
  price: string;
  img: string;
  hot?: boolean;
  best?: boolean;
  cat: Category;
}

const MENU_ITEMS: MenuItem[] = [
  // Cakes
  {
    name: "Chocolate Truffle Cake",
    desc: "Rich dark chocolate ganache cake, decadent and irresistible",
    price: "₹350",
    img: "/assets/generated/cake-chocolate-truffle.dim_400x300.jpg",
    hot: true,
    best: true,
    cat: "cakes",
  },
  {
    name: "Black Forest Cake",
    desc: "Classic layers of chocolate, cream & cherries",
    price: "₹300",
    img: "/assets/generated/cake-black-forest.dim_400x300.jpg",
    cat: "cakes",
  },
  {
    name: "Pineapple Cake",
    desc: "Light & refreshing pineapple cream cake",
    price: "₹280",
    img: "/assets/generated/cake-pineapple.dim_400x300.jpg",
    cat: "cakes",
  },
  {
    name: "Butterscotch Cake",
    desc: "Golden butterscotch with praline crunch",
    price: "₹320",
    img: "/assets/generated/cake-butterscotch.dim_400x300.jpg",
    cat: "cakes",
  },
  {
    name: "Custom Designer Cake",
    desc: "Your dream cake, made to order! 🎉",
    price: "₹500+",
    img: "/assets/generated/cake-custom.dim_400x300.jpg",
    best: true,
    cat: "cakes",
  },
  // Pastries
  {
    name: "Chocolate Pastry",
    desc: "Melt-in-your-mouth chocolate indulgence",
    price: "₹60",
    img: "/assets/generated/pastry-chocolate.dim_400x300.jpg",
    cat: "pastries",
  },
  {
    name: "Pineapple Pastry",
    desc: "Tropical & creamy pineapple pastry",
    price: "₹50",
    img: "/assets/generated/pastry-pineapple.dim_400x300.jpg",
    cat: "pastries",
  },
  {
    name: "Red Velvet Pastry",
    desc: "Velvety red sponge with cream cheese frosting",
    price: "₹80",
    img: "/assets/generated/pastry-red-velvet.dim_400x300.jpg",
    hot: true,
    best: true,
    cat: "pastries",
  },
  {
    name: "Butterscotch Pastry",
    desc: "Dreamy caramel butterscotch pastry",
    price: "₹70",
    img: "/assets/generated/pastry-butterscotch.dim_400x300.jpg",
    cat: "pastries",
  },
  // Cookies
  {
    name: "Choco Chip Cookies",
    desc: "Thick, chewy, loaded with chocolate chips",
    price: "₹150/pack",
    img: "/assets/generated/cookies-chocochip.dim_400x300.jpg",
    cat: "cookies",
  },
  {
    name: "Butter Cookies",
    desc: "Classic melt-in-mouth shortbread",
    price: "₹120",
    img: "/assets/generated/cookies-butter.dim_400x300.jpg",
    cat: "cookies",
  },
  {
    name: "Dry Fruit Cookies",
    desc: "Premium cashew, almond & raisin cookies",
    price: "₹180",
    img: "/assets/generated/cookies-dryfruits.dim_400x300.jpg",
    cat: "cookies",
  },
  // Breads
  {
    name: "White Bread",
    desc: "Soft fluffy everyday bread",
    price: "₹40",
    img: "/assets/generated/bread-white.dim_400x300.jpg",
    cat: "breads",
  },
  {
    name: "Brown Bread",
    desc: "Wholesome whole wheat loaf",
    price: "₹50",
    img: "/assets/generated/bread-brown.dim_400x300.jpg",
    cat: "breads",
  },
  {
    name: "Garlic Bread",
    desc: "Crispy golden garlic herb bread 🧄",
    price: "₹120",
    img: "/assets/generated/bread-garlic.dim_400x300.jpg",
    hot: true,
    cat: "breads",
  },
];

const CATEGORIES: { key: Category; label: string; emoji: string }[] = [
  { key: "all", label: "All", emoji: "✨" },
  { key: "cakes", label: "Cakes", emoji: "🎂" },
  { key: "pastries", label: "Pastries", emoji: "🧁" },
  { key: "cookies", label: "Cookies", emoji: "🍪" },
  { key: "breads", label: "Breads", emoji: "🦨" },
];

function addRippleEffect(e: MouseEvent<HTMLButtonElement>) {
  const btn = e.currentTarget;
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = e.clientX - rect.left - size / 2;
  const y = e.clientY - rect.top - size / 2;
  const ripple = document.createElement("span");
  ripple.className = "ripple";
  ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;
  btn.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove());
}

function MenuCard({
  item,
  onOrder,
}: { item: MenuItem; onOrder: (name: string) => void }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(600px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        "perspective(600px) rotateX(0) rotateY(0) translateY(0)";
    }
  };

  return (
    <div
      ref={cardRef}
      className="menu-card reveal"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-ocid="menu.item.1"
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex gap-1">
        {item.hot && <span className="badge-hot">🔥 Hot</span>}
        {item.best && <span className="badge-best">⭐ Bestseller</span>}
      </div>

      {/* Image */}
      <div className="card-img-wrap">
        <img src={item.img} alt={item.name} loading="lazy" />
      </div>

      {/* Content */}
      <div className="p-4">
        <h3
          className="font-bold text-base mb-1"
          style={{
            fontFamily: "'Playfair Display', serif",
            color: "oklch(var(--bakery-text))",
          }}
        >
          {item.name}
        </h3>
        <p
          className="text-xs mb-3 leading-relaxed"
          style={{
            color: "oklch(var(--bakery-muted))",
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          {item.desc}
        </p>
        <div className="flex items-center justify-between">
          <span
            className="text-lg font-extrabold"
            style={{
              color: "oklch(var(--bakery-accent))",
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            {item.price}
          </span>
          <button
            type="button"
            className="btn-bakery text-xs py-2 px-4"
            onClick={(e) => {
              addRippleEffect(e);
              onOrder(item.name);
            }}
            data-ocid="menu.primary_button"
          >
            Order
          </button>
        </div>
      </div>
    </div>
  );
}

interface MenuProps {
  onScrollToOrder: (item?: string) => void;
}

export default function Menu({ onScrollToOrder }: MenuProps) {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const sectionRef = useRevealSection() as React.RefObject<HTMLElement>;

  const filtered =
    activeCategory === "all"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((i) => i.cat === activeCategory);

  return (
    <section
      id="menu"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="py-20 px-4"
      style={{ background: "oklch(var(--bakery-bg))" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <p
            className="reveal text-sm font-semibold tracking-widest mb-2"
            style={{
              color: "oklch(var(--bakery-accent))",
              fontFamily: "'Poppins', sans-serif",
              letterSpacing: "0.2em",
            }}
          >
            OUR MENU
          </p>
          <h2 className="reveal section-title text-3xl sm:text-4xl lg:text-5xl">
            Made Fresh, Every
            <span style={{ color: "oklch(var(--bakery-accent))" }}>
              {" "}
              Single Day
            </span>
          </h2>
          <p
            className="reveal section-subtitle mt-3"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Har bite mein fresh ingredients aur pyaar ❤️
          </p>
        </div>

        {/* Category tabs */}
        <div
          className="reveal flex flex-wrap justify-center gap-2 mb-10"
          data-ocid="menu.tab"
        >
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat.key}
              className={`cat-tab${activeCategory === cat.key ? " active" : ""}`}
              onClick={() => setActiveCategory(cat.key)}
              data-ocid="menu.tab"
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="menu-grid">
          {filtered.map((item) => (
            <MenuCard
              key={item.name}
              item={item}
              onOrder={(name) => onScrollToOrder(name)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
