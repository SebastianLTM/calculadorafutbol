import { useState, useEffect } from "react";

export default function Calculadora() {
  const [input, setInput] = useState("");
  const [resultado, setResultado] = useState("");

  const manejarClick = (valor) => {
    setInput((prev) => prev + valor);
  };

  const calcular = () => {
    try {
      const res = eval(input).toString();
      setResultado(res);
      reproducirGol();
    } catch {
      setResultado("Error");
    }
  };

  const limpiar = () => {
    setInput("");
    setResultado("");
  };

  // 🎧 Sonido de gol
  const reproducirGol = () => {
    const audio = new Audio("https://www.myinstants.com/media/sounds/gol.mp3");
    audio.play();
  };

  // ⌨️ Soporte teclado
  useEffect(() => {
    const manejarTeclado = (e) => {
      const tecla = e.key;

      if (/[0-9+\-*/.]/.test(tecla)) {
        setInput((prev) => prev + tecla);
      } else if (tecla === "Enter") {
        calcular();
      } else if (tecla === "Backspace") {
        setInput((prev) => prev.slice(0, -1));
      } else if (tecla.toLowerCase() === "c") {
        limpiar();
      }
    };

    window.addEventListener("keydown", manejarTeclado);
    return () => window.removeEventListener("keydown", manejarTeclado);
  }, [input]);

  const estiloBoton = {
    width: "55px",
    height: "55px",
    margin: "5px",
    fontSize: "18px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#1e3a8a",
    color: "white",
    cursor: "pointer",
    boxShadow: "0 0 10px rgba(255,255,255,0.3)"
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "0px",
        fontFamily: "Arial",
        background: "linear-gradient(to bottom, #1e3a8a, #60a5fa)",
        minHeight: "100vh",
        color: "white",
        paddingTop: "30px"
      }}
    >
      <h1>⚽ Calculadora Futbolera PRO</h1>
      <p>(También puedes usar el teclado ⌨️)</p>

      <div>
        <input
          value={input}
          readOnly
          style={{
            width: "240px",
            margin: "5px",
            padding: "12px",
            fontSize: "18px",
            borderRadius: "10px",
            textAlign: "right"
          }}
        />
      </div>

      <div>
        <input
          value={resultado}
          readOnly
          style={{
            width: "240px",
            margin: "5px",
            padding: "12px",
            fontSize: "22px",
            borderRadius: "10px",
            backgroundColor: "#0f172a",
            color: "#38bdf8",
            textAlign: "right"
          }}
        />
      </div>

      <div>
        {["7", "8", "9", "/"].map((b) => (
          <button key={b} style={estiloBoton} onClick={() => manejarClick(b)}>
            {b}
          </button>
        ))}
      </div>

      <div>
        {["4", "5", "6", "*"].map((b) => (
          <button key={b} style={estiloBoton} onClick={() => manejarClick(b)}>
            {b}
          </button>
        ))}
      </div>

      <div>
        {["1", "2", "3", "-"].map((b) => (
          <button key={b} style={estiloBoton} onClick={() => manejarClick(b)}>
            {b}
          </button>
        ))}
      </div>

      <div>
        {["0", ".", "+"].map((b) => (
          <button key={b} style={estiloBoton} onClick={() => manejarClick(b)}>
            {b}
          </button>
        ))}
        <button
          style={{ ...estiloBoton, backgroundColor: "#ef4444" }}
          onClick={limpiar}
        >
          C
        </button>
      </div>

      <div>
        <button
          style={{
            ...estiloBoton,
            width: "240px",
            borderRadius: "15px",
            backgroundColor: "#22c55e"
          }}
          onClick={calcular}
        >
          = GOOL ⚽
        </button>
      </div>
    </div>
  );
}
