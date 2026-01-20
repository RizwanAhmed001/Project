import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { MyContext } from "../context/context";
import { toast } from "react-toastify";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { backendUrl } = useContext(MyContext);

  const token = localStorage.getItem("token");

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const getProduct = async () => {
    try {
      const response = await axios.get(
        backendUrl + `/singleproduct/${id}`,
        { headers: { token } }
      );

      if (response.data.success) {
        const p = response.data.singleProduct;
        setName(p.name);
        setPrice(p.price);
        setStock(p.stock);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error);
    }
  };

  useEffect(() => {
    getProduct();
  }, []);

  const updateProduct = async () => {
    try {
      const response = await axios.put(
        backendUrl + `/editproduct/${id}`,
        { name, price, stock },
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success("Product updated successfully");
        navigate("/products");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      <div className="bg-white p-6 rounded-xl shadow w-full max-w-md">

        <h2 className="text-2xl font-semibold mb-6 text-center">
          Edit Product
        </h2>

        <div className="space-y-4">

          <div>
            <label className="block mb-1 font-medium">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              className="w-full border p-2 rounded"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Price</label>
            <input
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              type="number"
              className="w-full border p-2 rounded"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Stock</label>
            <input
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              type="number"
              className="w-full border p-2 rounded"
            />
          </div>

          <button
            onClick={updateProduct}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Update Product
          </button>

        </div>

      </div>
    </div>
  );
};

export default EditProduct;
