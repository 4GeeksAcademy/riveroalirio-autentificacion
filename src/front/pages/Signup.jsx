import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {
    const [fullname, setFullname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const resp = await fetch("https://symmetrical-potato-wrrrvr7jvqg5cr7q-3001.app.github.dev/api/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ fullname, email, password })
        });
        if (resp.ok) navigate("/login");
        else {
            const data = await resp.json();
            alert(data.msg || "Error al registrarse");
        }
    };

    return (
        <div style={{ maxWidth: "400px", margin: "100px auto", padding: "20px" }}>
            <h2>Crear cuenta</h2>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: "10px" }}>
                    <label>Nombre completo</label><br />
                    <input type="text" value={fullname} onChange={e => setFullname(e.target.value)} required style={{ width: "100%", padding: "8px" }} />
                </div>
                <div style={{ marginBottom: "10px" }}>
                    <label>Email</label><br />
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} required style={{ width: "100%", padding: "8px" }} />
                </div>
                <div style={{ marginBottom: "10px" }}>
                    <label>Contraseña</label><br />
                    <input type="password" value={password} onChange={e => setPassword(e.target.value)} required style={{ width: "100%", padding: "8px" }} />
                </div>
                <button type="submit" style={{ width: "100%", padding: "10px", background: "#007bff", color: "white", border: "none", cursor: "pointer" }}>
                    Registrarse
                </button>
            </form>
            <p style={{ textAlign: "center", marginTop: "16px" }}>
                <Link to="/login">Ya tengo una cuenta</Link>
            </p>
        </div>
    );
};

export default Signup;
