import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";

export const MyContext = createContext([]);

const MyContextProvider = ({ children }) => {

  const backendUrl = "https://project-backend-34ol.onrender.com/api";

  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const navigate = useNavigate();

  const values = {
    token,
    setToken,
    backendUrl,
    navigate
  };

  return <MyContext.Provider value={values}>{children}</MyContext.Provider>;

};

export default MyContextProvider;
