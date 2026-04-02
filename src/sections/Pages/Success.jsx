import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { CheckCircle } from "lucide-react";

const Success = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { user, cart, lead_id } = location.state || {};

  /* ------------------ Safety ------------------ */
  useEffect(() => {
    // Prevent going back to checkout
    window.history.pushState(null, "", window.location.href);
    window.onpopstate = () => {
      navigate("/", { replace: true });
    };
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#F7F7FB] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow p-6 text-center">
        <CheckCircle size={64} className="mx-auto text-green-500 mb-4" />

        <h1 className="text-2xl font-semibold mb-2">
          Payment Successful 🎉
        </h1>

        <p className="text-gray-600 mb-6">
          Thank you for your purchase. Your payment has been received
          successfully.
        </p>

        {/* ORDER INFO */}
        {cart && (
          <div className="text-left bg-gray-50 rounded-xl p-4 mb-4 text-sm">
            <p className="mb-1">
              <b>Package:</b> {cart.title}
            </p>
            <p className="mb-1">
              <b>Quantity:</b> {cart.quantity}
            </p>

            {cart.includeConsultation && (
              <p className="mb-1">
                <b>Consultation:</b> ₹{cart.consultationPrice}
              </p>
            )}

            <p className="mt-2 font-semibold">
              Total Paid: ₹{cart.total}
            </p>
          </div>
        )}

        {/* USER INFO */}
        {user && (
          <div className="text-left bg-gray-50 rounded-xl p-4 mb-4 text-sm">
            <p className="mb-1">
              <b>Name:</b> {user.name}
            </p>
            <p className="mb-1">
              <b>Email:</b> {user.email}
            </p>
            <p className="mb-1">
              <b>Mobile:</b> {user.mobile}
            </p>
          </div>
        )}

        {lead_id && (
          <p className="text-xs text-gray-500 mb-4">
            Reference ID: <b>{lead_id}</b>
          </p>
        )}

        <button
          onClick={() => navigate("/packages", { replace: true })}
          className="mt-4 w-full h-11 rounded-full bg-[#0B0B7B] text-white font-semibold hover:scale-105 active:scale-95 cursor-pointer"
        >
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default Success;
