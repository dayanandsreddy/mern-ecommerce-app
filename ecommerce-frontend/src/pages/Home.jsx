import { useEffect, useState } from "react";
import API from "../api/api";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get("/products");
        setProducts(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProducts();
  }, []);

  const addToCart = async (productId) => {
    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/cart",
        {
          productId: productId,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert("Added to cart");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-10 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <div key={product._id} className="border rounded-lg p-4 shadow">
          <h2 className="text-xl font-bold">{product.name}</h2>

          <p className="text-gray-500 mt-2">{product.description}</p>

          <p className="text-lg font-semibold mt-3">₹{product.price}</p>

          <button
            onClick={() => addToCart(product._id)}
            className="mt-4 w-full bg-black text-white py-2 rounded"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;
