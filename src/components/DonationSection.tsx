"use client";

import { useState } from "react";
import { Heart, CheckCircle, Loader2, Star, Shield } from "lucide-react";

const PRESET_AMOUNTS = [100, 500, 1000, 2500];

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function DonationSection() {
  const [amount, setAmount] = useState<number>(500);
  const [customAmount, setCustomAmount] = useState("");
  const [isCustom, setIsCustom] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");

  const finalAmount = isCustom ? parseFloat(customAmount) || 0 : amount;

  const loadRazorpayScript = () =>
    new Promise<boolean>((resolve) => {
      if (window.Razorpay) return resolve(true);
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handleDonate = async () => {
    if (finalAmount < 1) {
      setError("Please enter a valid amount (minimum ₹1)");
      return;
    }
    setError("");
    setLoading(true);

    try {
      // Load Razorpay script
      const loaded = await loadRazorpayScript();
      if (!loaded) throw new Error("Failed to load payment gateway");

      // Create order
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: finalAmount,
          currency: "INR",
          notes: {
            purpose: "NurulQuran Sadaqah Jariyah",
            donor_name: donorName || "Anonymous",
          },
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create order");

      const { order, keyId } = data;

      // Open Razorpay checkout
      const options = {
        key: keyId,
        amount: order.amount,
        currency: order.currency,
        name: "NurulQuran",
        description: "Sadaqah Jariyah — Keep the Quran accessible for all",
        order_id: order.id,
        prefill: {
          name: donorName,
          email: donorEmail,
        },
        theme: {
          color: "#C49800",
          backdrop_color: "rgba(10, 10, 15, 0.85)",
        },
        modal: {
          backdropclose: false,
        },
        handler: async (response: any) => {
          // Verify payment
          try {
            const verifyRes = await fetch("/api/payment", {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              setSuccess(true);
            } else {
              setError("Payment verification failed. Please contact support.");
            }
          } catch {
            setError("Could not verify payment. Please contact support.");
          }
          setLoading(false);
        },
        modal: {
          ondismiss: () => setLoading(false),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", (response: any) => {
        setError(`Payment failed: ${response.error.description}`);
        setLoading(false);
      });
      rzp.open();
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  if (success) {
    return (
      <section id="donate" className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="glass-card rounded-3xl p-12">
            <div className="w-20 h-20 rounded-full bg-emerald/20 border-2 border-emerald flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="text-emerald w-10 h-10" />
            </div>
            <h3 className="font-display text-3xl text-parchment mb-3">JazakAllahu Khayran!</h3>
            <p className="text-parchment/60 text-lg mb-6 leading-relaxed">
              Your generous donation of{" "}
              <span className="text-gold font-semibold">₹{finalAmount}</span> has been received.
              May Allah accept your Sadaqah Jariyah and bless you abundantly. 🤲
            </p>
            <p className="text-parchment/40 text-sm italic">
              "When a person dies, his deeds come to an end except for three: Sadaqah Jariyah, 
              knowledge which is beneficial, or a virtuous descendant who prays for him." 
              <br /><span className="text-gold/60">— Sahih Muslim</span>
            </p>
            <button
              onClick={() => { setSuccess(false); setAmount(500); }}
              className="mt-8 btn-ghost rounded-xl px-6 py-3 text-sm"
            >
              Make Another Donation
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="donate" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Info */}
          <div>
            <div className="inline-flex items-center gap-2 text-gold/70 text-sm uppercase tracking-widest font-semibold mb-4">
              <div className="w-8 h-px bg-gold/40" />
              Sadaqah Jariyah
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-parchment mb-6 leading-tight">
              Help Keep the Quran
              <span className="text-gradient-gold"> Accessible to All</span>
            </h2>
            <p className="text-parchment/60 text-lg leading-relaxed mb-8">
              NurulQuran is a free platform serving millions worldwide. Your donation 
              is a continuous charity (Sadaqah Jariyah) — every person who reads the 
              Quran through our platform adds to your reward, in sha Allah.
            </p>

            {/* Hadith quote */}
            <div className="glass-card rounded-2xl p-6 mb-8 border-l-2 border-gold/50">
              <p className="text-parchment/80 italic text-base leading-relaxed mb-3">
                "The best of you are those who learn the Quran and teach it."
              </p>
              <p className="text-gold/70 text-sm font-semibold">— Prophet Muhammad ﷺ (Sahih Bukhari)</p>
            </div>

            {/* Impact stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: "2M+", label: "Monthly Readers" },
                { value: "50+", label: "Languages" },
                { value: "100%", label: "Free Forever" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="font-display font-bold text-2xl text-gradient-gold">{s.value}</div>
                  <div className="text-parchment/50 text-xs mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Donation Form */}
          <div className="glass-card rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gold/15 border border-gold/25 flex items-center justify-center">
                <Heart className="text-gold w-5 h-5 fill-gold/30" />
              </div>
              <div>
                <div className="font-semibold text-parchment">Make a Donation</div>
                <div className="text-parchment/50 text-xs">100% goes to platform development</div>
              </div>
            </div>

            {/* Preset Amounts */}
            <div className="grid grid-cols-4 gap-2 mb-4">
              {PRESET_AMOUNTS.map((a) => (
                <button
                  key={a}
                  onClick={() => { setAmount(a); setIsCustom(false); setCustomAmount(""); }}
                  className={`py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    !isCustom && amount === a
                      ? "btn-gold shadow-gold"
                      : "glass-card text-parchment/70 hover:text-parchment hover:border-gold/30"
                  }`}
                >
                  ₹{a}
                </button>
              ))}
            </div>

            {/* Custom Amount */}
            <div className="mb-6">
              <button
                onClick={() => setIsCustom(true)}
                className={`w-full py-3 rounded-xl text-sm font-medium transition-all duration-200 mb-3 ${
                  isCustom
                    ? "border border-gold/50 bg-gold/10 text-gold"
                    : "glass-card text-parchment/60 hover:text-parchment"
                }`}
              >
                Custom Amount
              </button>
              {isCustom && (
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/70 font-semibold">₹</span>
                  <input
                    type="number"
                    min="1"
                    placeholder="Enter amount"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="input-field w-full pl-8 pr-4 py-3 rounded-xl text-sm"
                    autoFocus
                  />
                </div>
              )}
            </div>

            {/* Donor Info */}
            <div className="space-y-3 mb-6">
              <input
                type="text"
                placeholder="Your name (optional)"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                className="input-field w-full px-4 py-3 rounded-xl text-sm"
              />
              <input
                type="email"
                placeholder="Email for receipt (optional)"
                value={donorEmail}
                onChange={(e) => setDonorEmail(e.target.value)}
                className="input-field w-full px-4 py-3 rounded-xl text-sm"
              />
            </div>

            {error && (
              <div className="mb-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                {error}
              </div>
            )}

            {/* Donate Button */}
            <button
              onClick={handleDonate}
              disabled={loading || finalAmount < 1}
              className={`w-full py-4 rounded-2xl font-bold text-base transition-all duration-200 flex items-center justify-center gap-3 ${
                finalAmount >= 1 && !loading
                  ? "btn-gold shadow-gold-lg"
                  : "bg-white/5 text-parchment/30 cursor-not-allowed"
              }`}
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Heart size={20} className="fill-ink/30" />
                  Donate ₹{finalAmount || 0} via Razorpay
                </>
              )}
            </button>

            {/* Trust badges */}
            <div className="flex items-center justify-center gap-4 mt-5 text-parchment/30 text-xs">
              <div className="flex items-center gap-1.5">
                <Shield size={12} />
                Secure Payment
              </div>
              <div className="w-px h-3 bg-parchment/20" />
              <div className="flex items-center gap-1.5">
                <Star size={12} />
                Sadaqah Jariyah
              </div>
              <div className="w-px h-3 bg-parchment/20" />
              <span>Razorpay</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
