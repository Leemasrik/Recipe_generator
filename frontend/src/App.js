import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/home";
import Login from "./components/login";
import Register from "./components/register";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [username, setUsername] = useState(localStorage.getItem("username") || "");

  const handleLogin = ({ token, name }) => {
    localStorage.setItem("token", token);
    localStorage.setItem("username", name);

    setToken(token);
    setUsername(name);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");

    setToken("");
    setUsername("");
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<Home token={token} username={username} handleLogout={handleLogout} />}
        />
        <Route path="/login" element={<Login handleLogin={handleLogin} />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;
