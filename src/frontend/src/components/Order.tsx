import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";
import { useRevealSection } from "../hooks/useScrollReveal";

const MENU_OPTIONS = [
  "Chocolate Truffle Cake – ₹350",
  "Black Forest Cake – ₹300",
  "Pineapple Cake – ₹280",
  "Butterscotch Cake – ₹320",
  "Custom Designer Cake – ₹500+",
  "Chocolate Pastry – ₹60",
  "Pineapple Pastry – ₹50",
  "Red Velvet Pastry – ₹80",
  "Butterscotch Pastry – ₹70",
  "Choco Chip Cookies – ₹150/pack",
  "Butter Cookies – ₹120",
  "Dry Fruit Cookies – ₹180",
  "White Bread – ₹40",
  "Brown Bread – ₹50",
  "Garlic Bread – ₹120",
];

interface OrderProps {
  initialItem?: string;
}

export default function Order({ initialItem }: OrderProps) {
  const sectionRef = useRevealSection() as React.RefObject<HTMLElement>;
  const { actor } = useActor();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [menuItem, setMenuItem] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Pre-select item if passed from menu/bestsellers
  useEffect(() => {
    if (initialItem) {
      const match = MENU_OPTIONS.find((o) => o.startsWith(initialItem));
      if (match) setMenuItem(match);
    }
  }, [initialItem]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Name is required";
    if (!phone.trim() || !/^[0-9]{10}$/.test(phone.replace(/[^0-9]/g, ""))) {
      errs.phone = "Enter a valid 10-digit phone number";
    }
    if (!menuItem) errs.menuItem = "Please select an item";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    try {
      if (!actor) throw new Error("Service not ready. Please try again.");
      await actor.submitOrder(
        name.trim(),
        phone.trim(),
        menuItem,
        message.trim(),
      );
      toast.success("Order placed! We'll contact you soon 🎉");
      setName("");
      setPhone("");
      setMenuItem("");
      setMessage("");
      setErrors({});
    } catch {
      toast.error("Something went wrong. Please try again or WhatsApp us!");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    background: "oklch(var(--bakery-bg))",
    border: "1.5px solid oklch(var(--bakery-accent) / 0.25)",
    borderRadius: 14,
    padding: "0.75rem 1rem",
    fontFamily: "'Poppins', sans-serif",
    fontSize: "0.9rem",
    color: "oklch(var(--bakery-text))",
    outline: "none",
    width: "100%",
    transition: "border-color 0.2s ease",
  };

  return (
    <section
      id="order"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="py-20 px-4"
      style={{ background: "oklch(var(--bakery-bg))" }}
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <p
            className="reveal text-sm font-semibold tracking-widest mb-2"
            style={{
              color: "oklch(var(--bakery-accent))",
              fontFamily: "'Poppins', sans-serif",
              letterSpacing: "0.2em",
            }}
          >
            PLACE AN ORDER
          </p>
          <h2 className="reveal section-title text-3xl sm:text-4xl lg:text-5xl">
            Order
            <span style={{ color: "oklch(var(--bakery-accent))" }}>
              {" "}
              Online 🛒
            </span>
          </h2>
          <p className="reveal section-subtitle mt-3">
            Form fill karo, hum tumse contact karenge 😊
          </p>
        </div>

        <div className="reveal order-panel p-8 md:p-10" data-ocid="order.panel">
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="order-name"
                  className="block text-sm font-semibold mb-1.5"
                  style={{
                    color: "oklch(var(--bakery-muted))",
                    fontFamily: "'Poppins', sans-serif",
                  }}
                >
                  Your Name *
                </label>
                <input
                  id="order-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Apna naam likho..."
                  style={{
                    ...inputStyle,
                    borderColor: errors.name ? "#FF4757" : undefined,
                  }}
                  autoComplete="name"
                  data-ocid="order.input"
                />
                {errors.name && (
                  <span
                    className="text-xs mt-1"
                    style={{ color: "#FF4757" }}
                    data-ocid="order.error_state"
                  >
                    {errors.name}
                  </span>
                )}
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="order-phone"
                  className="block text-sm font-semibold mb-1.5"
                  style={{
                    color: "oklch(var(--bakery-muted))",
                    fontFamily: "'Poppins', sans-serif",
                  }}
                >
                  Phone Number *
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit number"
                  style={{
                    ...inputStyle,
                    borderColor: errors.phone ? "#FF4757" : undefined,
                  }}
                  autoComplete="tel"
                  inputMode="numeric"
                  data-ocid="order.input"
                />
                {errors.phone && (
                  <span
                    className="text-xs mt-1"
                    style={{ color: "#FF4757" }}
                    data-ocid="order.error_state"
                  >
                    {errors.phone}
                  </span>
                )}
              </div>
            </div>

            {/* Item select */}
            <div className="mb-5">
              <label
                htmlFor="order-item"
                className="block text-sm font-semibold mb-1.5"
                style={{
                  color: "oklch(var(--bakery-muted))",
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                Select Item *
              </label>
              <select
                id="order-item"
                value={menuItem}
                onChange={(e) => setMenuItem(e.target.value)}
                style={{
                  ...inputStyle,
                  borderColor: errors.menuItem ? "#FF4757" : undefined,
                  appearance: "none",
                  cursor: "pointer",
                }}
                data-ocid="order.select"
              >
                <option value="">-- Kuch choose karo --</option>
                {MENU_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors.menuItem && (
                <span
                  className="text-xs mt-1"
                  style={{ color: "#FF4757" }}
                  data-ocid="order.error_state"
                >
                  {errors.menuItem}
                </span>
              )}
            </div>

            {/* Message */}
            <div className="mb-6">
              <label
                htmlFor="order-message"
                className="block text-sm font-semibold mb-1.5"
                style={{
                  color: "oklch(var(--bakery-muted))",
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                Special Message (optional)
              </label>
              <textarea
                id="order-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Koi special request? Cake customization? Likh do here..."
                rows={4}
                style={{ ...inputStyle, resize: "vertical" }}
                data-ocid="order.textarea"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <button
                type="submit"
                disabled={loading}
                className="btn-bakery w-full sm:w-auto flex items-center justify-center gap-2 py-3 px-8"
                data-ocid="order.submit_button"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Placing Order...
                  </>
                ) : (
                  "🍰 Place Order"
                )}
              </button>

              <a
                href="https://wa.me/919716676769?text=Hi!%20I%20want%20to%20place%20an%20order"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-bakery w-full sm:w-auto text-center py-3 px-8"
                style={{
                  background: "#25D366",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                  textDecoration: "none",
                }}
                data-ocid="order.primary_button"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  role="img"
                  aria-label="WhatsApp"
                >
                  <title>WhatsApp</title>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Order via WhatsApp
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
