import { useContext, useEffect, useState } from "react";
import { MyContext } from "../context/context";
import axios from "axios";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);

  const { backendUrl, navigate } = useContext(MyContext);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/");
    }
  }, [token]);

  const allProducts = async () => {
    try {
      const response = await axios.get(
        backendUrl + "/allproducts",
        { headers: { token } }
      );

      if (response.data.success) {
        setProducts(response.data.allProducts);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error);
    }
  };

  const deleteProduct = async (id) => {
  try {
    const response = await axios.delete(
      backendUrl + `/deleteproduct/${id}`,
      { headers: { token } }
    );

    if (response.data.success) {
      toast.success("Product deleted");

      setProducts(products.filter((p) => p._id !== id));
    } else {
      toast.error(response.data.message);
    }
  } catch (error) {
    toast.error(error);
  }
};


  useEffect(() => {
    allProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-6xl mx-auto bg-white p-6 rounded-xl shadow">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            All Products
          </h2>

          <Link to="/addproduct">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Add Product
            </button>
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-3 border">ProductId</th>
                <th className="p-3 border">Name</th>
                <th className="p-3 border">Price</th>
                <th className="p-3 border">Stock</th>
                <th className="p-3 border text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr
                  key={product._id}
                  className="hover:bg-gray-50"
                >
                  <td className="p-3 border">{product._id}</td>
                  <td className="p-3 border">{product.name}</td>
                  <td className="p-3 border">₹{product.price}</td>
                  <td className="p-3 border">{product.stock}</td>

                  <td className="p-3 border text-center space-x-2">
                    <Link to={`/editproduct/${product._id}`}>
                      <button className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600">
                        Edit
                      </button>
                    </Link>

                    <button className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                    onClick={() => deleteProduct(product._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default Products;
