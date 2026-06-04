import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const resp = await fetch("https://symmetrical-potato-wrrrvr7jvqg5cr7q-3001.app.github.dev/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });
            const data = await resp.json();
            if (!resp.ok) {
                setError(data.msg || "Error al iniciar sesión");
                return;
            }
            sessionStorage.setItem("token", data.token);
            navigate("/private");
        } catch (err) {
            setError("No se pudo conectar con el servidor");
        }
    };

    return (
        <div style={{ maxWidth: "400px", margin: "100px auto", padding: "20px" }}>
            <h2>Iniciar sesión</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: "10px" }}>
                    <label>Email</label><br />
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                        style={{ width: "100%", padding: "8px", boxSizing: "border-box" }} />
                </div>
                <div style={{ marginBottom: "10px" }}>
                    <label>Contraseña</label><br />
                    <input type="password" value={password} onChange={e => setPassword(e.target.value)} required
                        style={{ width: "100%", padding: "8px", boxSizing: "border-box" }} />
                </div>
                <button type="submit"
                    style={{ width: "100%", padding: "10px", background: "#007bff", color: "white", border: "none", cursor: "pointer" }}>
                    Entrar
                </button>
            </form>
            <p style={{ textAlign: "center", marginTop: "16px" }}>
                <Link to="/signup">Crear cuenta</Link>
            </p>
        </div>
    );
};

export default Login;
