import { useState } from "react";
import axios from "axios";
import "./Auth.css";
function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerUser = async () => {
    try {
      const response = await axios.post(
        "https://asthra11-resumecraft-backend-production.up.railway.app/api/users/register",
        {
          name,
          email,
          password,
        }
      );

      alert("Registration Successful!");
      console.log(response.data);
    } catch (error) {
      alert("Registration Failed!");
      console.log(error);
    }
  };

 return (
 
  <div className="auth-container">

    <h1>ResumeCraft</h1>

    <h2>Register</h2>
    <p className="auth-subtitle">
  Create your account to start building professional resumes.
</p>

    <input
      type="text"
      placeholder="Enter Name"
      value={name}
      onChange={(e) => setName(e.target.value)}
    />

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
    

    <button onClick={registerUser}>
      Register
    </button>

  </div>
);
}
export default Register;