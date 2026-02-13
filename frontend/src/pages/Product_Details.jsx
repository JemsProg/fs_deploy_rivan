import axios from "axios";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { BASE_URL } from "../api/base";
import Loading from "../components/Loading";
import { authRequest } from "../api/Auth_refresh";
import { useNavigate } from "react-router-dom";

export default function Product_Details() {
  const [product, setProduct] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const navigate = useNavigate();

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/products/${id}`);
      setProduct(response.data);
      setIsLoading(false);
    } catch (err) {
      console.log(err);
      setIsLoading(true);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const increase = () => {
    if (quantity < product.countInStock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = async () => {
    setAdding(true);
    try {
      const payload = { product_id: product.id, qty: quantity };
      const res = await authRequest("post", "/cart/add/", payload);
      console.log("Added to cart:", res.data);
      navigate("/cart");
    } catch (err) {
      console.error("Add to cart failed:", err);
      alert("Failed to add to cart. Please try again.");
    } finally {
      setAdding(false);
    }
  };

  if (isLoading) return <Loading />;

  return (
    <div className="bg-white min-h-screen flex items-center justify-center px-6">
      <div className="max-w-6xl w-full">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row gap-12 items-start">
          {/* Product Image */}
          <div className="w-full md:w-1/3">
            <img
              src={`${BASE_URL}${product.image}`}
              alt={product.product_name}
              className="w-full object-contain"
            />
          </div>

          {/* Product Info */}
          <div className="w-full md:w-1/2 space-y-4">
            <h1 className="text-2xl font-semibold text-gray-800">
              {product.product_name}
            </h1>

            <p className="text-lg font-medium text-gray-700">
              ${product.product_price}
            </p>

            <p className="text-sm text-gray-600">
              Available Stocks: {product.countInStock}
            </p>

            {/* Quantity Selector */}
            <div className="flex items-center gap-3 mt-2">
              <div className="flex items-center bg-blue-900 text-white">
                <button
                  onClick={decrease}
                  className="px-3 py-1 hover:bg-blue-800"
                >
                  -
                </button>

                <span className="px-4 py-1 bg-white text-black">
                  {quantity}
                </span>

                <button
                  onClick={increase}
                  className="px-3 py-1 hover:bg-blue-800"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={adding}
                className="bg-blue-900 text-white px-6 py-2 text-sm hover:bg-blue-800 transition disabled:opacity-50"
              >
                {adding ? "Adding..." : "Add to cart"}
              </button>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="mt-10 max-w-3xl">
          <h2 className="text-sm font-semibold mb-2">Description</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            {product.description}
          </p>
        </div>
      </div>
    </div>
  );
}
