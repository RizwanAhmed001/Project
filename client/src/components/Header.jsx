import { useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import { MyContext } from "../context/context";

const Header = () => {
  
  const {token, setToken} = useContext(MyContext);

  useEffect(() => {
    console.log("Working")
  }, [token])

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
  }

  return (
    <header className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        
        <h1 className="text-2xl font-bold">
          <Link to="/">Sharaco</Link>
        </h1>

        <nav className="flex items-center space-x-4">
          {token ? (
            <>
              <Link
                to="/dashboard"
                className="hover:text-blue-400 transition-colors"
              >
                Dashboard
              </Link>
              <Link
                to="/reports"
                className="hover:text-blue-400 transition-colors"
              >
                Reports
              </Link>
              <Link
                to="/customers"
                className="hover:text-blue-400 transition-colors"
              >
                Customers
              </Link>
              <Link
                to="/products"
                className="hover:text-blue-400 transition-colors"
              >
                Products
              </Link>
              <Link
                to="/invoice"
                className="hover:text-blue-400 transition-colors"
              >
                Invoice
              </Link>
              <button
                onClick={logout}
                className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/register"
              className="bg-blue-500 px-3 py-1 rounded hover:bg-blue-600 transition-colors"
            >
              Register
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
