import { ArrowLeft, Clock } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import PackageImg from "../../assets/CleansingPackage/pkg1.webp";

/* ---------------- Helpers ---------------- */
const toNumber = (value, fallback = 0) => {
  if (typeof value === "number" && !isNaN(value)) return value;
  if (typeof value === "string") {
    const n = parseInt(value.replace(/[₹,]/g, "").trim());
    return isNaN(n) ? fallback : n;
  }
  return fallback;
};

const waitForRazorpay = () =>
  new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    let attempts = 0;
    const interval = setInterval(() => {
      attempts++;
      if (window.Razorpay) { clearInterval(interval); resolve(); }
      else if (attempts >= 20) { clearInterval(interval); reject(new Error("Razorpay SDK did not load in time.")); }
    }, 500);
  });

/* ---------------- Component ---------------- */
const CartSummary = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const leadId = location.state?.leadId;
  const bookingCode = location.state?.bookingCode;
  const incomingPackage = location.state?.package;

  /* Redirect if required state is missing — run only on mount */
  useEffect(() => {
    if (!incomingPackage || !leadId) navigate("/");
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /* Load Razorpay SDK */
  useEffect(() => {
    if (window.Razorpay) return;
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onerror = () => console.error("Razorpay SDK failed to load");
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) document.body.removeChild(script);
    };
  }, []);

  const [cartItem] = useState(() => {
    if (!incomingPackage) return {
      id: 1, title: "Liver Detox Program",
      price: 2599, originalPrice: 3500, quantity: 1, image: PackageImg,
    };
    return {
      ...incomingPackage,
      price: toNumber(incomingPackage.price, 2599),
      originalPrice: toNumber(incomingPackage.originalPrice, 3500),
      quantity: toNumber(incomingPackage.quantity, 1),
      image: incomingPackage.image || PackageImg,
    };
  });

  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(false); /* FIX 3: verification loading state */
  const [includeConsultation, setIncludeConsultation] = useState(false);

  const CONSULTATION_PRICE = 1100;
  const itemPrice    = toNumber(cartItem.price, 2599);
  const itemQuantity = toNumber(cartItem.quantity, 1);
  const itemTotal    = itemPrice * itemQuantity;
  const total        = itemTotal + (includeConsultation ? CONSULTATION_PRICE : 0);

  /* Go to packages page — navigating back loses leadId */
  const handleBack = () => navigate("/packages");

  /* ---------------- Payment flow ---------------- */
  const proceedToPayment = async () => {
    if (!leadId) { alert("Session expired. Please fill the form again."); return; }

    setLoading(true);

    try {
      await waitForRazorpay();
    } catch {
      alert("Payment gateway could not be loaded. Please refresh and try again.");
      setLoading(false);
      return;
    }

    try {
      const items = [{ name: cartItem.title, price: itemPrice }];
      if (includeConsultation) items.push({ name: "1-on-1 Consultation", price: CONSULTATION_PRICE });

      const res = await fetch(
        "https://backend.ashishsuryawanshi.com/api/updatePackageAndCreateOrder",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            lead_id: leadId,
            book_name: cartItem.title,
            book_amount: total,
            quantity: itemQuantity,
            items,
          }),
        }
      );

      const rawText = await res.text();
      let data;
      try { data = JSON.parse(rawText); }
      catch { throw new Error("Unexpected server response. Please try again."); }

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Order creation failed. Please try again.");
      }

      openRazorpay(data);
    } catch (err) {
      alert(err.message);
      setLoading(false);
    }
  };

  const openRazorpay = (orderData) => {
    if (!window.Razorpay) {
      alert("Payment gateway unavailable. Please refresh and try again.");
      setLoading(false);
      return;
    }

    const rzp = new window.Razorpay({
      key: orderData.key,
      amount: orderData.amount,
      currency: orderData.currency || "INR",
      name: "Divine Touch",
      description: "Package Booking",
      order_id: orderData.order_id,
      prefill: {
        name: orderData.name || "",
        email: orderData.email || "",
        contact: orderData.mobile || "",
      },
      theme: { color: "#0B0B7B" },
      modal: {
        ondismiss: () => setLoading(false),
      },
      handler: (response) => {
        setLoading(false);
        verifyPayment(response, orderData);
      },
    });

    rzp.on("payment.failed", (response) => {
      alert(`Payment failed: ${response.error.description}`);
      setLoading(false);
    });

    rzp.open();
  };

  const verifyPayment = async (paymentResponse, orderData) => {
    setVerifying(true); /* FIX 3: show verifying overlay */
    try {
      const res = await fetch(
        "https://backend.ashishsuryawanshi.com/api/verifyPayment_l2",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            razorpay_order_id: paymentResponse.razorpay_order_id,
            razorpay_payment_id: paymentResponse.razorpay_payment_id,
            razorpay_signature: paymentResponse.razorpay_signature,
            lead_id: orderData.lead_id,
          }),
        }
      );

      const data = await res.json();

      if (data.success) {
        navigate("/packages/success", {
          state: { booking_code: orderData.booking_code || bookingCode },
        });
      } else {
        alert(data.message || "Payment verification failed. Please contact support.");
        setVerifying(false);
      }
    } catch {
      alert("Verification failed. Please contact support.");
      setVerifying(false);
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <section className="min-h-screen bg-[#F7F7FB] py-6 md:py-8 lg:py-12">

      {/* FIX 3: Full-screen verification overlay */}
      {verifying && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl px-8 py-6 text-center shadow-xl max-w-[90%] md:max-w-md">
            <div className="w-10 h-10 md:w-12 md:h-12 border-4 border-[#0B0B7B] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="font-semibold text-[#0B0B7B] text-base md:text-lg">Verifying payment...</p>
            <p className="text-sm text-gray-500 mt-1">Please do not close this page</p>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-md md:max-w-2xl lg:max-w-4xl px-4 md:px-6 lg:px-8 pt-4 md:pt-6 lg:pt-8">

        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-[28px] md:text-3xl lg:text-4xl font-semibold">Your Cart</h1>
          <button
            onClick={handleBack}
            className="flex items-center gap-1 text-sm md:text-base text-gray-500 hover:text-black cursor-pointer"
          >
            <ArrowLeft size={16} className="md:w-5 md:h-5" /> Back
          </button>
        </div>

        <div className="mt-4 h-px bg-gray-200" />

        {/* Selected Packages title */}
        <p className="mt-4 text-[18px] md:text-xl lg:text-2xl font-semibold">Selected Packages</p>

        {/* Package card - responsive layout */}
        <div className="mt-3 flex flex-col sm:flex-row gap-3 rounded-2xl bg-[#F5F7F8] p-4 md:p-5 lg:p-6 shadow-md">
          <img
            src={cartItem.image}
            alt={cartItem.title}
            className="h-16 w-16 md:h-20 md:w-20 lg:h-24 lg:w-24 rounded-xl object-cover"
          />
          <div className="flex-1">
            <p className="text-sm md:text-base lg:text-lg font-semibold">{cartItem.title}</p>
            <div className="mt-1 flex items-center gap-2 flex-wrap">
              <span className="font-bold text-[#010080] text-[16px] md:text-lg lg:text-xl">₹{itemPrice}</span>
              <span className="text-[12px] md:text-sm line-through text-[#01008080]">₹{cartItem.originalPrice}</span>
            </div>
            <p className="mt-3 text-[16px] md:text-base lg:text-lg font-medium">Quantity : {itemQuantity}</p>
          </div>
        </div>

        {/* Consultation upsell - responsive */}
        <div className="mt-6 md:mt-8 lg:mt-10">
          <div className="mb-2 flex items-center gap-2">
            <Clock size={16} className="md:w-5 md:h-5 text-[#EE344E]" />
            <span className="text-[18px] md:text-xl lg:text-2xl font-semibold text-[#010080]">Exclusive Offer!</span>
          </div>

          <div className="rounded-2xl bg-[#010080] p-4 md:p-5 lg:p-6 text-white">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="checkbox"
                checked={includeConsultation}
                onChange={() => setIncludeConsultation((v) => !v)}
                className="mt-1 h-4 w-4 md:h-5 md:w-5 cursor-pointer"
              />
              <div className="flex-1">
                <p className="text-base md:text-lg">1-on-1 Consultation on Posture Analysis</p>
                <p className="text-base md:text-lg font-semibold mt-1">₹{CONSULTATION_PRICE}</p>
                <p className="mt-1 text-[14px] md:text-sm text-[#EE344E]">Hr. Ashish Suryawanshi</p>
                <p className="mt-4 text-[#FFFFFFB2] text-sm md:text-base">What this Session includes:</p>
                <ul className="list-disc pl-4 space-y-1 text-[14px] md:text-sm text-[#FFFFFFB2]">
                  <li>30 minute posture analysis session</li>
                  <li>Expert guidance based on your body condition</li>
                  <li>Virtual consultation from anywhere</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Price summary - responsive */}
        <div className="mt-6 md:mt-8 lg:mt-10 rounded-2xl border border-[#EE344E80] bg-[#EE344E0D] p-5 md:p-6 lg:p-7">
          <p className="font-semibold text-[14px] md:text-base lg:text-lg mb-4">Selected Package</p>

          <div className="flex justify-between text-[14px] md:text-base text-[#000000B2]">
            <span className="font-medium">{cartItem.title}</span>
            <span className="font-medium">₹{itemTotal}</span>
          </div>

          {includeConsultation && (
            <div className="flex justify-between text-[14px] md:text-base text-[#000000B2] mt-2">
              <span>1-on-1 Consultation</span>
              <span>₹{CONSULTATION_PRICE}</span>
            </div>
          )}

          <div className="border-t border-[#0000001A] my-4 md:my-5 lg:my-6" />

          <div className="flex justify-between font-semibold text-[20px] md:text-2xl lg:text-3xl">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
        </div>

        {/* CTA - responsive */}
        <button
          disabled={loading}
          onClick={proceedToPayment}
          className="mx-auto mt-4 md:mt-6 lg:mt-8 block h-12 md:h-14 lg:h-16 w-full md:w-3/4 lg:w-1/2 rounded-full bg-[#0B0B7B] text-white font-semibold text-sm md:text-base lg:text-lg hover:scale-105 active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-transform"
        >
          {loading ? "Processing..." : "Proceed to Payment"}
        </button>

        <p className="text-[#6A7282] text-[12px] md:text-sm mt-3 text-center">
          Secure checkout powered by industry-standard encryption
        </p>

      </div>
    </section>
  );
};

export default CartSummary;