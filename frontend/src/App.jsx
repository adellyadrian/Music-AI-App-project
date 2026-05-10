import { useState } from "react";
import Greeting from "./Greeting";
import Login from "./Login";
import "./greeting.css"
import Register from "./Register";
import Account from "./Account";

function App() {
  const [page, setPage] = useState("greeting");
  const [greetingStage, setGreetingStage] = useState("intro");

  return (
    <>
      {page === "greeting" && (
        <Greeting 
          onRegister={() => setPage("register")} 
          onLogin={() => setPage("login")}
          stage={greetingStage}
          setStage={setGreetingStage}
        />
      )}

      {page === "menu" && (
        <div className="menu">
          <button onClick={() => setPage("register")}>
            Register
          </button>

          <button onClick={() => setPage("login")}>
            Login
          </button>

        </div>
      )}
      {page === "login" && (
        <Login onBack={() => setPage("greeting")} onSuccess={() => setPage("account")} />
      )}
      {page === "register" && (
        <Register onBack={() => setPage("greeting")} />
      )}
      {page === "account" && (
        <Account onLogout={() => setPage("greeting")}
      />
)}
    </>
  );
}

export default App;
