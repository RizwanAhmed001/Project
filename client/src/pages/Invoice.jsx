import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { MyContext } from "../context/context";
import { toast } from "react-toastify";

const Invoice = () => {

  const { backendUrl, navigate } = useContext(MyContext);

  const [customerId, setCustomerId] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    if(!token){
      navigate("/")
    }
  }, [token])

  const [items, setItems] = useState([{ itemId: "", quantity: "" }]);

  const addAnotherProduct = () => {
    setItems([...items, { itemId: "", quantity: "" }]);
  };

  const handleChange = (index, e) => {
    const updatedItems = [...items];
    updatedItems[index][e.target.name] = e.target.value;
    setItems(updatedItems);
  };

  const createInvoice = async () => {
    const response = await axios.post(
      backendUrl + "/createinvoice",
      { customerId, items },
      { headers: { token } },
    );
    const data = await response.data;
    console.log(data)

    try {
      if(data.success == true){
        toast.success("Invoice Created")
        console.log(data)
        navigate(`/singleinvoice/${data.invoice._id}`)
      }
      else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error)
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start p-6">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-6 text-center">Create Invoice</h1>

        <div className="mb-5">
          <label className="block text-sm font-medium mb-1">Customer ID</label>
          <input
            onChange={(event) => setCustomerId(event.target.value)}
            type="text"
            name="customerid"
            placeholder="Enter customer id"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {items.map((item, index) => (
          <div key={index} className="grid grid-cols-2 gap-4 mb-4">

            <input
              type="text"
              name="itemId"
              placeholder="Product ID"
              value={item.itemId}
              onChange={(event) => handleChange(index, event)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              value={item.quantity}
              onChange={(e) => handleChange(index, e)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        ))}

        <div className="flex gap-3 mt-4">
          <button
            type="button"
            onClick={addAnotherProduct}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            + Add another product
          </button>

          <button
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
            onClick={createInvoice}
          >
            Create Invoice
          </button>
        </div>
      </div>
    </div>
  );
};

export default Invoice;
