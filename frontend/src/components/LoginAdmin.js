import { useState } from "react";

function LoginAdmin({ apiUrl, onLogin }) {
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [verClave, setVerClave] = useState(false); // NUEVO: mostrar u ocultar la contraseña
  const [error, setError] = useState("");

  const enviar = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${apiUrl}/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario, contrasena }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message);
        return;
      }
      onLogin(data.token);
    } catch (err) {
      setError("No se pudo conectar con el servidor");
    }
  };

  return (
    <form className="formulario" onSubmit={enviar}>
      <h2>Ingreso de la administradora</h2>

      <div>
        <label>Usuario</label>
        <input value={usuario} onChange={(e) => setUsuario(e.target.value)} required />
      </div>

      <div>
        <label>Contraseña</label>
        <input
          type={verClave ? "text" : "password"}
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
          required
        />
                <button type="button" className="boton-ver" onClick={() => setVerClave(!verClave)}>
          {verClave ? "Ocultar" : "Ver"}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      <div>
                  <button type="submit" className="boton-entrar">Entrar</button>
      </div>
    </form>
  );
}

export default LoginAdmin;