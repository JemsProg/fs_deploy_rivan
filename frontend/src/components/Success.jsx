import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Success() {
  const navigate = useNavigate();

  const handleRedirect = () => {
    navigate("/cart");
  };

  // Optional: allow redirect on Enter key press
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === "Enter") {
        navigate("/cart");
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [navigate]);

  return (
    <div
      onClick={handleRedirect}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-green-200 cursor-pointer transition-all duration-300"
    >
      <div className="bg-white shadow-2xl rounded-2xl p-10 max-w-md w-full text-center transform hover:scale-105 transition duration-300">
        
        {/* Success Icon */}
        <div className="flex items-center justify-center mb-6">
          <div className="w-20 h-20 flex items-center justify-center rounded-full bg-green-100">
            <svg
              className="w-10 h-10 text-green-600"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

        {/* Text */}
        <h1 className="text-3xl font-bold text-green-600 mb-4">
          Payment Successful!
        </h1>

        <p className="text-gray-600 mb-6">
          Thank you for your purchase. Your transaction has been completed
          successfully.
        </p>

        <p className="text-sm text-gray-400">
          Click anywhere to return to your cart.
        </p>
      </div>
    </div>
  );
}
