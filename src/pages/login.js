import { useState } from "react";

function Login() {

  // ESTADOS
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  // FUNCIÓN LOGIN
  const iniciarSesion = async () => {

    try {

      const respuesta = await fetch(
        "http://localhost:3001/login",
        {

          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            usuario,
            password
          })
        }
      );

      const datos = await respuesta.json();

      setMensaje(datos.mensaje);

    } catch (error) {

      setMensaje("Error al conectar con servidor");
    }
  };

  return (

    <div style={{
      textAlign:"center",
      padding:"40px"
    }}>

      <h1>Iniciar Sesión</h1>

      <input
        type="text"
        placeholder="Usuario"
        value={usuario}
        onChange={(e)=>setUsuario(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={iniciarSesion}>
        Ingresar
      </button>

      <p>{mensaje}</p>

    </div>
  );
}

export default Login;