import { useState } from "react";
import "./register.css";



function Register({ onBack }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async () => {
    try {
      const response = await fetch("http://localhost:8000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
           username, 
           password 
        }),
    });

    const data = await response.json();
    if (response.ok) {
      setMessage("Account created successfully 🎉");
    } else {
      setMessage(data.message || "Something went wrong ❌");
    }
   } catch (err) {
      console.log("Error:", err);
      setMessage("Server error ⚠️");
    }
  };

  return (
    <div>
      <div className="top">
        <h1 className="app-title">Vibeo App</h1>
        <p onClick={onBack} className="back-txt">
          ← Back
        </p>
      </div>
      <h1 className="create-acc">Create your account</h1>
      <div className="inputs">
        <input
          placeholder="Username "
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="input1"
        /> <br/>
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input2"
        /><br/>
        <button onClick={handleRegister} className="register-btn">
          Register
        </button>
        {message && <div className="message">{message}</div>}
      </div>
    </div>
  );
}

export default Register;