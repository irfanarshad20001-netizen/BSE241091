import { Check, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useAppContext } from "../context/AppContext.jsx";
import api, { getErrorMessage } from "../lib/api.js";

const plans = [
  { id: "starter", title: "Starter", price: 99, credits: 100, description: "A little spark for your next big idea." },
  { id: "creator", title: "Creator", price: 399, credits: 500, description: "For when inspiration keeps flowing.", featured: true },
  { id: "studio", title: "Studio", price: 699, credits: 1000, description: "Room to explore every possibility." },
];

function loadRazorpay() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function Plans() {
  const { token, user, refreshCredits } = useAppContext();

  async function purchase(plan) {
    if (!token) {
      window.location.assign("/login");
      return;
    }
    try {
      const loaded = await loadRazorpay();
      if (!loaded) throw new Error("Unable to load secure checkout. Please try again.");
      const { data: order } = await api.post("/api/user/create-order", { planId: plan.id });
      const checkout = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "Imagify",
        description: `${plan.credits} image credits`,
        order_id: order.orderId,
        prefill: { name: user?.name, email: user?.email },
        theme: { color: "#b88cf1" },
        handler: async (response) => {
          try {
            const result = await api.post("/api/user/verify-payment", response);
            await refreshCredits();
            toast.success(result.data.message);
          } catch (requestError) {
            toast.error(getErrorMessage(requestError));
          }
        },
        modal: { ondismiss: () => toast.info("Checkout closed. No credits were charged.") },
      });
      checkout.on("payment.failed", (response) => toast.error(response.error?.description || "Payment could not be completed."));
      checkout.open();
    } catch (requestError) {
      toast.error(getErrorMessage(requestError));
    }
  }

  return (
    <section className="page-shell">
      <div className="page-heading">
        <span className="eyebrow">MORE ROOM TO IMAGINE</span>
        <h1>Find your creative <span className="gradient-text">flow.</span></h1>
        <p>Choose a credit pack and keep turning your ideas into images.</p>
      </div>
      <div className="plans-grid">
        {plans.map((plan) => (
          <article className={`plan-card ${plan.featured ? "featured" : ""}`} key={plan.id}>
            {plan.featured && <span className="popular-tag">MOST POPULAR</span>}
            <h2>{plan.title}</h2>
            <p>{plan.description}</p>
            <div className="plan-price">₹{plan.price}<small>one-time</small></div>
            <div className="plan-credits"><Check size={14} /> {plan.credits.toLocaleString()} image credits</div>
            <button type="button" onClick={() => purchase(plan)} className={`button ${plan.featured ? "button-primary" : "button-quiet"}`}><Sparkles size={15} /> Get {plan.title}</button>
          </article>
        ))}
      </div>
      <p className="plan-note">Secure checkout powered by Razorpay. Credits are added after payment verification.</p>
      {!token && <p className="plan-note">You’ll be asked to <Link to="/login" className="inline-link">log in</Link> before checkout.</p>}
    </section>
  );
}
