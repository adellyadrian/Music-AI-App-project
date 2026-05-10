import { useState } from "react";
import "./login.css";

function Login({ onBack, onSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      const response = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setError("");
        console.log("LOGIN SUCCESS:", data);
        onSuccess();
      } else {
      setError(data.message || "Invalid credentials ❌");
    }

    } catch (err) {
      console.log(err);
      setError("Server error ⚠️");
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
      <h1 className="login-acc">Log in your account</h1>
      <div className="inputs"></div>
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="input1"
        />
        <br />

        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input2"
        /><br/>
      
      <button onClick={handleLogin} className="login-btn">
        Login
      </button>
      {error && <div className="error">{error}</div>}
    </div>
  );
}

export default Login;