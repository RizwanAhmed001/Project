import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { MyContext } from "../context/context";

const Reports = () => {
  const token = localStorage.getItem("token");

  const {backendUrl, navigate} = useContext(MyContext);

  useEffect(() => {
    if(!token){
      navigate("/")
    }
  }, [token])

  const [customerId, setCustomerId] = useState("");
  const [date, setDate] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const [data, setData] = useState(null);

  const customerReport = async () => {
    const res = await axios.get( backendUrl + `/report/customer/${customerId}`,
      { headers: {token} }
    );
    setData(res.data);
  };

  const dateReport = async () => {
    const res = await axios.get( backendUrl + `/report/date?date=${date}`,
      { headers: {token} }
    );
    setData(res.data);
  };

  const salesReport = async () => {
    const res = await axios.get(backendUrl + `/report/sales?from=${from}&to=${to}`,
      { headers: {token} }
    );
    setData(res.data);
  };

  return (
    <div className="p-6 space-y-6">

      <h1 className="text-2xl font-bold">Reports</h1>

      <div className="border p-4 rounded">
        <h2 className="font-semibold">Customer Wise</h2>
        <input
          className="border p-2 mr-2"
          placeholder="Customer ID"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
        />
        <button
          onClick={customerReport}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Get Report
        </button>
      </div>

      <div className="border p-4 rounded">
        <h2 className="font-semibold">Date Wise</h2>
        <input
          type="date"
          className="border p-2 mr-2"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button
          onClick={dateReport}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Get Report
        </button>
      </div>

      <div className="border p-4 rounded">
        <h2 className="font-semibold">Sales Report</h2>

        <input
          type="date"
          className="border p-2 mr-2"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        />

        <input
          type="date"
          className="border p-2 mr-2"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />

        <button
          onClick={salesReport}
          className="bg-purple-600 text-white px-4 py-2 rounded"
        >
          Get Sales
        </button>
      </div>

      {data && (
        <pre className="bg-gray-100 p-4 rounded overflow-auto">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  );
};

export default Reports;
