import { type MouseEvent, useRef } from "react";
import { useRevealSection } from "../hooks/useScrollReveal";

const BEST_SELLERS = [
  {
    name: "Chocolate Truffle Cake",
    desc: "Ghaziabad ka no.1 cake! Rich, dark & absolutely divine. 😍",
    price: "₹350",
    img: "/assets/generated/cake-chocolate-truffle.dim_400x300.jpg",
    hot: true,
    best: true,
  },
  {
    name: "Red Velvet Pastry",
    desc: "Velvety red sponge with dreamy cream cheese frosting. Har kisi ki fav!",
    price: "₹80",
    img: "/assets/generated/pastry-red-velvet.dim_400x300.jpg",
    best: true,
  },
  {
    name: "Garlic Bread",
    desc: "Crispy, golden, loaded with garlic butter. Sunday sorted! 🧄",
    price: "₹120",
    img: "/assets/generated/bread-garlic.dim_400x300.jpg",
    hot: true,
  },
  {
    name: "Custom Designer Cake",
    desc: "Apna dream cake banwao! Wedding, birthday, anniversary — sab ke liye.",
    price: "₹500+",
    img: "/assets/generated/cake-custom.dim_400x300.jpg",
    best: true,
  },
];

interface BestSellersProps {
  onScrollToOrder: (item?: string) => void;
}

export default function BestSellers({ onScrollToOrder }: BestSellersProps) {
  const sectionRef = useRevealSection() as React.RefObject<HTMLElement>;

  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="py-20 px-4"
      style={{ background: "oklch(var(--bakery-surface))" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p
            className="reveal text-sm font-semibold tracking-widest mb-2"
            style={{
              color: "oklch(var(--bakery-accent))",
              fontFamily: "'Poppins', sans-serif",
              letterSpacing: "0.2em",
            }}
          >
            CROWD FAVOURITES
          </p>
          <h2 className="reveal section-title text-3xl sm:text-4xl lg:text-5xl">
            Best{" "}
            <span style={{ color: "oklch(var(--bakery-accent))" }}>
              Sellers
            </span>
          </h2>
          <p className="reveal section-subtitle mt-3">
            Inhe ek baar try karo, aur repeat order toh pakka hai! 🔥
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BEST_SELLERS.map((item, i) => (
            <BestSellerCard
              key={item.name}
              item={item}
              index={i + 1}
              onOrder={(name) => onScrollToOrder(name)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function BestSellerCard({
  item,
  index,
  onOrder,
}: {
  item: (typeof BEST_SELLERS)[0];
  index: number;
  onOrder: (name: string) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(700px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-6px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        "perspective(700px) rotateX(0) rotateY(0) translateY(0)";
    }
  };

  const addRipple = (e: MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px`;
    btn.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove());
  };

  return (
    <div
      ref={cardRef}
      className="menu-card reveal"
      style={{
        transition: "transform 0.35s ease, box-shadow 0.35s ease",
        transformStyle: "preserve-3d",
        transitionDelay: `${(index - 1) * 0.08}s`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-ocid={`bestseller.item.${index}`}
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex gap-1 flex-wrap">
        {item.hot && <span className="badge-hot">🔥 Hot</span>}
        {item.best && <span className="badge-best">⭐ Bestseller</span>}
      </div>

      <div className="card-img-wrap h-52">
        <img src={item.img} alt={item.name} loading="lazy" />
      </div>

      <div className="p-5">
        <h3
          className="font-bold text-base mb-2"
          style={{
            fontFamily: "'Playfair Display', serif",
            color: "oklch(var(--bakery-text))",
          }}
        >
          {item.name}
        </h3>
        <p
          className="text-xs mb-4 leading-relaxed"
          style={{
            color: "oklch(var(--bakery-muted))",
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          {item.desc}
        </p>
        <div className="flex items-center justify-between">
          <span
            className="text-xl font-extrabold"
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
              addRipple(e);
              onOrder(item.name);
            }}
            data-ocid="bestseller.primary_button"
          >
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
}
