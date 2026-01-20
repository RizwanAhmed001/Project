import { Route, Routes } from "react-router-dom";
import Register from "./pages/Register";
import { ToastContainer } from "react-toastify";
import Customers from "./pages/Customers";
import AddCustomer from "./pages/AddCustomer";
import SingleCustomer from "./pages/SingleCustomer";
import EditCustomer from "./pages/EditCustomer";
import AddProduct from "./pages/AddProduct";
import Products from "./pages/Products";
import EditProduct from "./pages/EditProduct";
import Invoice from "./pages/Invoice";
import SingleInvoice from "./pages/SingleInvoice";
import Home from "./pages/Home";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";

function App() {
  return (
    <div>
      <ToastContainer />
        <Header />
      <div>
        <Routes>
          <Route element={<Home />} path="/" />
          <Route element={<Register />} path="/register" />
          <Route element={<Customers />} path="/customers"/>
          <Route element={<AddCustomer />} path="/addcustomer"/>
          <Route element={<SingleCustomer />} path="/customer/:id"/>
          <Route element={<EditCustomer />} path="/editcustomer/:id"  />
          <Route element={<AddProduct />} path="/addproduct" />
          <Route element={<Products />} path="/products" />
          <Route element={<EditProduct />} path="/editproduct/:id" />
          <Route element={<Invoice />} path="/invoice" />
          <Route element={<SingleInvoice />} path="/singleinvoice/:id" />
          <Route element={<Dashboard />} path="/dashboard" />
          <Route element={<Reports />} path="/reports" />
        </Routes>
      </div>
        <Footer />
    </div>
  );
}

export default App;
