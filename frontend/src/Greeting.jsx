import { useEffect, useState } from "react";
import "./greeting.css";


function Greeting({ onRegister, onLogin, stage, setStage }) {
  const title = "Welcome to Vibeo App 🎵";
  const desc = "Create your mood, explore music, and enjoy a smart AI experience ✨";
  const titleWords = title.split(" ");
  const descWords = desc.split(" ");
  const [titleVisible, setTitleVisible] = useState([]);
  const [descVisible, setDescVisible] = useState([]);


  useEffect(() => {
    if (stage !== "intro") return;

    let i = 0;

    const titleInterval = setInterval(() => {
      setTitleVisible((prev) => [...prev, titleWords[i]]);
      i++;

      if (i === titleWords.length) {
        clearInterval(titleInterval);

        setTimeout(() => {
          let j = 0;

          const descInterval = setInterval(() => {
            setDescVisible((prev) => [...prev, descWords[j]]);
            j++;

            if (j === descWords.length) {
              clearInterval(descInterval);

              setTimeout(() => {
                setStage("move");

                setTimeout(() => {
                  setStage("done");
                }, 800);

              }, 600);
            }
          }, 120);

        }, 500);
      }
    }, 200);

    return () => clearInterval(titleInterval);

  }, [stage]);

  useEffect(() => {
  if (stage === "done") {
    setTitleVisible(titleWords);
    setDescVisible(descWords);
  }
  }, [stage]);


  return (
    <div className={`wrapper ${stage}`}>
      <div className="content">
        <h1>Hello!</h1>
        <h2 className="subtitle">
          {titleVisible.map((w, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.12}s` }}>{w}{" "} </span>
          ))}
        </h2>
        <p className="desc">
          {descVisible.map((w, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.12}s` }}>{w}{" "} </span>
          ))}
        </p>
      </div>
      {stage === "done" && (
      <div className={`buttons ${stage === "done" ? "show" : ""}`}>
        <button onClick={onLogin}>
          Login
        </button>
        <button onClick={onRegister}>
          Register
        </button>
      </div>
    )}
    </div>
  );
}

export default Greeting;