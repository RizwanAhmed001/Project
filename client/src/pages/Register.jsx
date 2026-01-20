import React, { useContext, useState } from "react";
import axios from "axios";
import { MyContext } from "../context/context";
import { toast } from "react-toastify";

const Register = () => {

  const {backendUrl, setToken, navigate}  = useContext(MyContext);

  const [login, setLogin] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerApi = async () => {
    const response = await axios.post(backendUrl + "/register", {name, email, password});
    const data = await response.data;
    try {
      if(data.success == true){
        setToken(data.token);
        localStorage.setItem("token", data.token)
        navigate("/dashboard")
      }
      else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error);
    }
  }

  const loginApi = async () => {
    const response = await axios.post(backendUrl + "/login", {email, password});
    const data = await response.data;
    try {
      if(data.success == true){
        setToken(data.token);
        localStorage.setItem("token", data.token)
        navigate("/dashboard")
      }
      else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error);
    }
  }


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">

        {/* Register */}
        {!login && (
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-center text-gray-800">
              Register
            </h2>

            <div className="flex flex-col">
              <label htmlFor="name" className="text-sm text-gray-600 mb-1">
                Name
              </label>
              <input
                onChange={(event) => setName(event.target.value)}
                type="text"
                id="name"
                name="name"
                placeholder="Enter Name"
                required
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="email" className="text-sm text-gray-600 mb-1">
                Email
              </label>
              <input
                onChange={(event) => setEmail(event.target.value)}
                type="email"
                id="email"
                name="email"
                placeholder="Email"
                required
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="password" className="text-sm text-gray-600 mb-1">
                Password
              </label>
              <input
                onChange={(event) => setPassword(event.target.value)}
                type="password"
                id="password"
                name="password"
                placeholder="Password"
                required
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition" onClick={registerApi}>
              Submit
            </button>

            <p className="text-sm text-center text-gray-600">
              Already have an account?{" "}
              <button
                onClick={() => setLogin(!login)}
                className="text-blue-600 font-medium hover:underline"
              >
                Login
              </button>
            </p>
          </div>
        )}

        {/* Login */}
        {login && (
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-center text-gray-800">
              Login
            </h2>

            <div className="flex flex-col">
              <label htmlFor="email" className="text-sm text-gray-600 mb-1">
                Email
              </label>
              <input
                onChange={(event) => setEmail(event.target.value)}
                type="email"
                id="email"
                name="email"
                placeholder="Email"
                required
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="password" className="text-sm text-gray-600 mb-1">
                Password
              </label>
              <input
                onChange={(event) => setPassword(event.target.value)}
                type="password"
                id="password"
                name="password"
                placeholder="Password"
                required
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
            onClick={loginApi}>
              Submit
            </button>

            <p className="text-sm text-center text-gray-600">
              Don't have an account?{" "}
              <button
                onClick={() => setLogin(!login)}
                className="text-green-600 font-medium hover:underline"
              >
                Signup
              </button>
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Register;

