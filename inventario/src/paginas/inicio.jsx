import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sesion from "../componentes/Sesion";

export default function Inicio() {
  const [Usuario, setUsuario] = useState("");
  const [Contraseña, setContraseña] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      usuario: Usuario,
      contraseña: Contraseña,
    };

    try {
      const res = await fetch("http://localhost:5000/api/usuarios/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const resData = await res.json();

      if (res.ok && resData.success) {
        alert("✅ Bienvenido " + resData.usuario);
        setContraseña("");
        setUsuario("");
        navigate("/inventario"); 
      } else {
        alert("❌ " + resData.message);
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ Error al conectar con el servidor");
    }
  };

  return (
    <Sesion
      handleSubmit={handleSubmit}
      setContraseña={setContraseña}
      setUsuario={setUsuario}
    />
  );
}
