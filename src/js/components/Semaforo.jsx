import React, { useState } from "react";
import "../../styles/semaforo.css";

    const Semaforo = () => {
        const [color,setColor] = useState("red");
        const[mostrarPurple, stMostrarPurple] =useState(false)

        const cambiarColor = () => {
            if (color === "red") setColor("green");
            else if (color === "green") setColor("yellow");
            else setColor("red");
        }


    return (
      <div>
        <div className="semaforo">
          <div
            className={color === "red" ? "luz red activa" : "luz red"}
            onClick={() => setColor("red")}
          ></div>
          <div
            className={color === "yellow" ? "luz yellow activa" : "luz yellow"}
            onClick={() => setColor("yellow")}
          ></div>
          <div
            className={color === "green" ? "luz green activa" : "luz green"}
            onClick={() => setColor("green")}
          ></div>
          {mostrarPurple && (
            <div
              className={color === "purple" ? "luz purple activa" : "luz purple"}
              onClick={() => setColor("purple")}
            ></div>
          )}
        </div>
        {/* Botones fuera de la caja del semáforo */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "140px", margin: "20px auto", alignItems: "center" }}>
          <button className="boton" onClick={cambiarColor}>
            Cambiar color
          </button>
          <button className="boton" onClick={() => stMostrarPurple(true)}>
            Añadir purple
          </button>
        </div>
      </div>
    );
  }

export default Semaforo;



