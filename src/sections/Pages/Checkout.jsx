import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Shield, CreditCard } from "lucide-react";

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { user, cart } = location.state || {};
  const [isProcessing, setIsProcessing] = useState(false);

  /* ------------------ Safety Check ------------------ */
  useEffect(() => {
    if (!user || !cart) {
      alert("Missing checkout data. Please start again.");
      navigate("/");
    }
  }, [user, cart, navigate]);

  /* ------------------ Load Razorpay ------------------ */
  useEffect(() => {
    if (!window.Razorpay) {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  /* ------------------ Payment Handler ------------------ */
  const handlePayNow = async () => {
    if (isProcessing) return;
    setIsProcessing(true);

    try {
      const payload = {
        name: user.name,
        phone_code: "+91",
        mobile: user.mobile,
        email: user.email,

        form_country: "India",
        form_currency: "INR",

        country: "India",
        address:
          user.address.length < 10
            ? `${user.address}, ${user.city}`
            : user.address,
        city: user.city,
        state: user.state.length < 3 ? "Maharashtra" : user.state,
        pincode: user.pincode,

        book_code: String(cart.id),
        book_type: "program",
        book_name: cart.title.replace(/^\d+\.\s*/, ""),
        book_link: window.location.href,
        book_amount: cart.total,

        reference: "Website Checkout",
        quantity: cart.quantity,

        book_quantity: [cart.quantity],
        items: [
          {
            item_id: cart.id,
            item_name: cart.title.replace(/^\d+\.\s*/, ""),
            price: cart.total
          }
        ]
      };

      const res = await fetch(
        "https://ashishsuryawanshi.valleyhoster.com/api/createPayment",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }
      );

      const data = await res.json();
      console.log("🟢 createPayment response:", data);

      if (!data.success) {
        throw new Error(data.message || "Payment initiation failed");
      }

      const options = {
        key: data.key,
        amount: data.amount,
        currency: data.currency,
        order_id: data.order_id,

        name: "Your Brand Name",
        description: cart.title,

        prefill: {
          name: user.name,
          email: user.email,
          contact: user.mobile
        },

        handler: async function (response) {
          try {
            console.log("✅ Razorpay success:", response);
            console.log("➡️ Calling verifyPayment API");

            const verifyRes = await fetch(
              "https://ashishsuryawanshi.valleyhoster.com/api/verifyPayment",
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                  gateway: "razorpay",
                  lead_id: data.lead_id
                })
              }
            );

            const verifyData = await verifyRes.json();
            console.log("✅ verifyPayment response:", verifyData);

            if (verifyData.success) {
              navigate("/packages/success");
            } else {
              alert("Payment verification failed. Please contact support.");
              setIsProcessing(false);
            }
          } catch (err) {
            console.error("Verification error:", err);
            alert("Verification failed. Please contact support.");
            setIsProcessing(false);
          }
        },

        modal: {
          ondismiss: () => {
            console.warn("⚠️ Razorpay popup closed");
            setIsProcessing(false);
          }
        },

        theme: { color: "#0B0B7B" }
      };

      const rzp = new window.Razorpay(options);

      rzp.on("payment.failed", function (response) {
        console.error("❌ Payment failed:", response.error);
        alert(response.error.description || "Payment failed");
        setIsProcessing(false);
      });

      rzp.open();
    } catch (err) {
      console.error("❌ Payment error:", err);
      alert("Something went wrong. Please try again.");
      setIsProcessing(false);
    }
  };

  /* ------------------ UI ------------------ */
  return (
    <div className="min-h-screen bg-[#F7F7FB] p-4 sm:p-6 pb-10 sm:pb-10">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4 sm:mb-6 cursor-pointer active:scale-98"
        >
          <ArrowLeft size={20} />
          <span className="text-sm sm:text-base">Back to Cart</span>
        </button>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Checkout</h1>
        <p className="text-gray-600 text-sm sm:text-base mt-1">Complete your purchase securely</p>
      </div>

      <div className="max-w-2xl mx-auto space-y-6 sm:space-y-8 mb-32 sm:mb-36">
        {/* CUSTOMER DETAILS */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-4 sm:mb-6">
            <div className="h-8 w-8 rounded-full bg-blue-50 flex items-center justify-center">
              <CreditCard size={16} className="text-blue-600" />
            </div>
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Customer Details</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <p className="text-xs sm:text-sm text-gray-500 mb-1">Full Name</p>
              <p className="text-sm sm:text-base font-medium text-gray-900">{user?.name}</p>
            </div>
            
            <div>
              <p className="text-xs sm:text-sm text-gray-500 mb-1">Mobile Number</p>
              <p className="text-sm sm:text-base font-medium text-gray-900">+91 {user?.mobile}</p>
            </div>
            
            <div className="sm:col-span-2">
              <p className="text-xs sm:text-sm text-gray-500 mb-1">Email Address</p>
              <p className="text-sm sm:text-base font-medium text-gray-900">{user?.email}</p>
            </div>
            
            <div className="sm:col-span-2">
              <p className="text-xs sm:text-sm text-gray-500 mb-1">Shipping Address</p>
              <p className="text-sm sm:text-base font-medium text-gray-900">
                {user?.address}, {user?.city}, {user?.state} – {user?.pincode}
              </p>
            </div>
          </div>
        </div>

        {/* ORDER SUMMARY */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6">Order Summary</h2>

          <div className="space-y-4 sm:space-y-5">
            <div className="flex justify-between items-center pb-4 border-b">
              <div>
                <p className="font-medium text-gray-900 text-sm sm:text-base">{cart?.title}</p>
                <p className="text-gray-500 text-xs sm:text-sm mt-1">Quantity: {cart?.quantity}</p>
              </div>
              <span className="font-semibold text-gray-900 text-sm sm:text-base">₹{cart?.price * cart?.quantity}</span>
            </div>

            {cart?.includeConsultation && (
              <div className="flex justify-between items-center pb-4 border-b">
                <div>
                  <p className="font-medium text-gray-900 text-sm sm:text-base">1-on-1 Consultation</p>
                  <p className="text-gray-500 text-xs sm:text-sm mt-1">30-minute video call</p>
                </div>
                <span className="font-semibold text-gray-900 text-sm sm:text-base">₹{cart?.consultationPrice}</span>
              </div>
            )}

            <div className="pt-4 border-t">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-lg sm:text-xl font-bold text-gray-900">Total Amount</p>
                  <p className="text-gray-500 text-xs sm:text-sm mt-1">Inclusive of all taxes</p>
                </div>
                <span className="text-xl sm:text-2xl font-bold text-[#0B0B7B]">₹{cart?.total}</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* PAYMENT CTA - Fixed at bottom with more spacing */}
      <div className="fixed bottom-0 left-0 right-0 bg-white px-4 sm:px-6 py-4 sm:py-5 shadow-lg border-t">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={handlePayNow}
            disabled={isProcessing}
            className={`h-14 sm:h-16 w-full rounded-xl sm:rounded-2xl font-semibold text-white text-lg sm:text-xl transition-all duration-200 flex items-center justify-center gap-3 ${
              isProcessing 
                ? "bg-gray-400 cursor-not-allowed" 
                : "bg-gradient-to-r from-[#0B0B7B] to-[#1a1aa6] hover:from-[#0a0a6d] hover:to-[#151588] active:scale-[0.99] shadow-lg cursor-pointer active:scale-97"
            }`}
          >
            <CreditCard size={22} />
            {isProcessing ? "Processing Payment..." : `Pay ₹${cart?.total}`}
          </button>
          <p className="text-center text-gray-500 text-xs sm:text-sm mt-3">
            You will be redirected to Razorpay's secure payment gateway
          </p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;