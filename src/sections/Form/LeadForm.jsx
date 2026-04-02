import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";

/* ---------------------------- Input Component ---------------------------- */
const Input = ({ label, placeholder, value, onChange, type = "text", error, maxLength }) => (
  <div>
    <label className="text-sm font-medium text-gray-700">{label}</label>
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      maxLength={maxLength}
      className={`mt-1 w-full rounded-lg border px-4 py-3 text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#0B0B7B] focus:border-[#0B0B7B] ${
        error ? "border-red-400" : "border-gray-300 hover:border-[#0B0B7B]"
      }`}
    />
    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
  </div>
);

const LeadFormModal = ({ onClose, selectedPackage }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
    country_id: "",
    phone_code: "",
    mobile: "",
    state: "",
    city: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [countries, setCountries] = useState([]);
  const [countriesError, setCountriesError] = useState(false);

  /* ---------------- Lock body scroll while modal is open ---------------- */
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = "auto"; };
  }, []);

  /* ---------------- Load countries ---------------- */
  useEffect(() => {
    const loadCountries = async () => {
      try {
        const res = await fetch(
          "https://drmamatajain.valleyhoster.com/api/locations?type=country"
        );
        if (!res.ok) throw new Error("Failed to fetch countries");
        const data = await res.json();
        if (data.status) {
          setCountries(data.data);
        } else {
          setCountriesError(true);
        }
      } catch {
        setCountriesError(true);
      }
    };
    loadCountries();
  }, []);

  /* ---------------- Helpers ---------------- */
  const set = (field) => (e) =>
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));

  const countryOptions = countries.map((c) => ({
    value: c.id,
    label: c.name,
    phonecode: c.phonecode,
  }));

  /* ---------------- Validation ---------------- */
  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = "Name required";
    if (!formData.email) {
      e.email = "Email required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      e.email = "Enter a valid email";
    }
    if (!formData.country) e.country = "Country required";
    if (!/^[0-9]{7,15}$/.test(formData.mobile)) e.mobile = "Enter a valid mobile number";
    if (!formData.city.trim()) e.city = "City required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  /* ---------------- Submit ---------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedPackage) { alert("No package selected."); return; }
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch(
        "https://backend.ashishsuryawanshi.com/api/storeLead",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.name,
            phone_code: formData.phone_code || "91",
            mobile: formData.mobile,
            email: formData.email,
            country: formData.country,
            state: formData.state,
            city: formData.city,
          }),
        }
      );

      const rawText = await res.text();
      let data;
      try { data = JSON.parse(rawText); }
      catch { throw new Error("Unexpected server response. Please try again."); }

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to create lead.");
      }

      const leadId =
        data.lead_id ?? data.leadId ?? data.id ??
        data.data?.lead_id ?? data.data?.id;

      if (!leadId) throw new Error("Lead created but no ID returned. Please contact support.");

      const bookingCode =
        data.booking_code ?? data.bookingCode ?? data.data?.booking_code;

      setLoading(false);
      onClose();
      navigate("/packages/cart", {
        state: { package: selectedPackage, leadId, bookingCode },
      });
    } catch (err) {
      alert(err.message);
      setLoading(false);
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-md rounded-2xl bg-white shadow-xl flex flex-col max-h-[90vh]">

        {/* Header */}
        <div className="flex items-center justify-between border-b p-4">
          <h3 className="text-lg font-semibold">Enter Your Details</h3>
          <button
            onClick={onClose}
            className="rounded-full border p-1 bg-white cursor-pointer hover:bg-gray-100 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto scrollbar-hide p-5">
          {countriesError && (
            <p className="mb-3 text-xs text-red-500 bg-red-50 rounded-lg px-3 py-2">
              Failed to load countries. Please refresh and try again.
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name *"
              placeholder="Enter your name"
              value={formData.name}
              onChange={set("name")}
              error={errors.name}
              maxLength={60}
            />

            <Input
              label="Email *"
              placeholder="Enter your email"
              value={formData.email}
              onChange={set("email")}
              error={errors.email}
              maxLength={100}
            />

            {/* Country */}
            <div>
              <label className="text-sm font-medium text-gray-700">Country *</label>
              <Select
                options={countryOptions}
                placeholder="Select country"
                className="mt-1 text-sm"
                styles={{
                  control: (base) => ({
                    ...base,
                    borderRadius: "0.5rem",
                    padding: "2px",
                    borderColor: errors.country ? "#f87171" : "#d1d5db",
                    boxShadow: "none",
                    "&:hover": { borderColor: "#0B0B7B" },
                  }),
                }}
                onChange={(opt) => {
                  const selected = countries.find((c) => c.id === opt.value);
                  setFormData((prev) => ({
                    ...prev,
                    country: selected?.name || "",
                    country_id: opt.value,
                    phone_code: selected?.phonecode || "",
                  }));
                  setErrors((prev) => ({ ...prev, country: undefined }));
                }}
              />
              {errors.country && (
                <p className="text-xs text-red-500 mt-1">{errors.country}</p>
              )}
            </div>

            {/* Mobile */}
            <div>
              <label className="text-sm font-medium text-gray-700">Mobile *</label>
              <div className="flex mt-1">
                <div className="border rounded-l-lg px-3 py-3 bg-gray-100 text-sm min-w-[56px] text-center">
                  +{formData.phone_code || "00"}
                </div>
                <input
                  type="text"
                  value={formData.mobile}
                  onChange={set("mobile")}
                  placeholder="Enter mobile number"
                  maxLength={15}
                  className={`w-full border rounded-r-lg px-4 py-3 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#0B0B7B] ${
                    errors.mobile ? "border-red-400" : "border-gray-300"
                  }`}
                />
              </div>
              {errors.mobile && (
                <p className="text-xs text-red-500 mt-1">{errors.mobile}</p>
              )}
            </div>

            <Input
              label="State"
              placeholder="Enter state (optional)"
              value={formData.state}
              onChange={set("state")}
              maxLength={60}
            />

            <Input
              label="City *"
              placeholder="Enter city"
              value={formData.city}
              onChange={set("city")}
              error={errors.city}
              maxLength={60}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-[#0B0B7B] py-3 text-white font-semibold cursor-pointer transition-all duration-200 hover:bg-[#090963] hover:shadow-lg active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Submitting..." : "Next"}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default LeadFormModal;