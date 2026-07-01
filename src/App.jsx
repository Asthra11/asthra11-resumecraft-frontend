import { useState } from "react";
import "./App.css";

import Register from "./Register";
import Login from "./Login";
import Profile from "./Profile";

function App() {
  const [page, setPage] = useState("login");
  const [isLoggedIn, setIsLoggedIn] = useState(
  localStorage.getItem("loggedInUser") !== null
);

  return (
    <div>

      <nav className="navbar">

        <div className="logo">
          ResumeCraft
        </div>

        <div className="nav-links">

          <button
            className={page === "register" ? "active" : ""}
            onClick={() => setPage("register")}
          >
            Register
          </button>

          <button
            className={page === "login" ? "active" : ""}
            onClick={() => setPage("login")}
          >
            Login
          </button>

          {isLoggedIn && (
  <button
    className={page === "profile" ? "active" : ""}
    onClick={() => setPage("profile")}
  >
    Profile
  </button>
)}
{isLoggedIn && (
  <button
    onClick={() => {
      localStorage.removeItem("loggedInUser");

alert("Logged out successfully!");

setIsLoggedIn(false);
setPage("login");;
    }}
  >
    Logout
  </button>
)}

        </div>

      </nav>

      {page === "register" && <Register />}

      {page === "login" && (
       <Login
  onLoginSuccess={() => {
    setIsLoggedIn(true);
    setPage("profile");
  }}
/>
      )}

      {page === "profile" && isLoggedIn && <Profile />}
      <footer className="footer">
  Created by <strong>Asthra</strong>
</footer>

    </div>
  );
}

export default App;