import { useState } from "react";
import axios from "axios";
import "./Auth.css";
function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 const loginUser = async () => {
  try {
    const response = await axios.post(
      "https://asthra11-resumecraft-backend-production.up.railway.app/api/users/login",
      {
        email,
        password,
      }
    );

    console.log("Login Response:", response.data);

    localStorage.setItem(
      "loggedInUser",
      JSON.stringify(response.data)
    );

    if (typeof onLoginSuccess === "function") {
      onLoginSuccess();
    }

    alert("Login Successful!");

  } catch (error) {

    console.log("Login Error:", error);

    if (error.response) {
      console.log("Status:", error.response.status);
      console.log("Data:", error.response.data);
    }

    alert("Login Failed!");
  }
};

return (
  <div className="auth-container">

    <h1>ResumeCraft</h1>

    <h2>Login</h2>
    <p className="auth-subtitle">
  Welcome back! Sign in to continue.
</p>

    <input
      type="email"
      placeholder="Enter Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />

    <input
      type="password"
      placeholder="Enter Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />

    <button onClick={loginUser}>
      Login
    </button>
    

  </div>
);
}

export default Login;