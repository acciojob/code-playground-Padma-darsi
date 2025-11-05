import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom";
import './../styles/App.css';

const Home = () => (
  <div>
    <h2>Code Playground - Private Page</h2>
    <p>Only accessible to authenticated users.</p>
  </div>
);

const Login = ({ onLogin }) => {
  return (
    <div>
      <h2>Login Page</h2>
      <button onClick={onLogin}>Login</button>
    </div>
  );
};

// PrivateRoute component
const PrivateRoute = ({ isAuthenticated, children }) => {
  return isAuthenticated ? children : <Navigate to="/login" />;
};

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <div className="main-container">
      <Router>
        <nav style={{ marginBottom: "20px" }}>
          <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
          <Link to="/login" style={{ marginRight: "10px" }}>Login</Link>
          {isAuthenticated && <button onClick={handleLogout}>Logout</button>}
        </nav>
        <p>Status: {isAuthenticated ? "Authenticated" : "Unauthenticated"}</p>

        <Routes>
          <Route
            path="/"
            element={
              <PrivateRoute isAuthenticated={isAuthenticated}>
                <Home />
              </PrivateRoute>
            }
          />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
        </Routes>
      </Router>
    </div>
  );
};

export default App;

