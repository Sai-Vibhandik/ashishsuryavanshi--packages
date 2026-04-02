import { X, ArrowRight } from "lucide-react";

// Helper function to format price
const formatPrice = (price) => {
  if (typeof price === 'number' && !isNaN(price)) {
    return `₹${price.toLocaleString('en-IN')}`;
  }
  return '₹2,599'; // Fallback
};

const PricePopup = ({ onClose, onBuyNow, selectedPackage }) => {
  // Log for debugging
  console.log("PricePopup selectedPackage:", selectedPackage);
  console.log("PricePopup price value:", selectedPackage?.price);
  console.log("PricePopup price type:", typeof selectedPackage?.price);
  
  return (
    <div className="fixed inset-0 z-50 flex items-end bg-black/40">
      <div className="relative w-full rounded-t-2xl bg-white px-4 py-10 shadow-lg">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full border p-1 cursor-pointer hover:bg-blue-700"
        >
          <X size={18} />
        </button>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">1 Package</p>
            <p className="text-2xl font-bold">
              {formatPrice(selectedPackage?.price)}
            </p>
            <p className="text-sm text-gray-500 line-through">
              {formatPrice(selectedPackage?.originalPrice)}
            </p>
          </div>

          <button
            onClick={onBuyNow}
            className="flex items-center gap-2 rounded-full bg-[#0B0B7B] px-6 py-3 text-white font-semibold cursor-pointer active:scale-95 hover:scale-105"
          >
            Buy Now
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PricePopup;