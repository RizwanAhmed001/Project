import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 px-6">

      <h1 className="text-4xl font-bold mb-6 text-gray-800 text-center">
        Welcome to Sharaco
      </h1>

      <p className="text-gray-600 mb-8 text-center max-w-md">
        Manage your customers, products, and invoices efficiently with Sharaco.
      </p>

      <Link to="/dashboard">
        <button className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors text-lg font-medium">
          Go to Dashboard
        </button>
      </Link>

    </div>
  );
};

export default Home;
