import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Private = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();
    const token = location.state?.token || sessionStorage.getItem("token");

    useEffect(() => {
        if (!token) { navigate("/login"); return; }
        fetch("https://symmetrical-potato-wrrrvr7jvqg5cr7q-3001.app.github.dev/api/private", {
            headers: { "Authorization": "Bearer " + token }
        })
        .then(r => r.ok ? r.json() : Promise.reject())
        .then(data => { setUser(data.user); setLoading(false); })
        .catch(() => navigate("/login"));
    }, []);

    if (loading) return <p style={{margin:"100px auto", textAlign:"center"}}>Cargando...</p>;

    return (
        <div style={{ maxWidth: "500px", margin: "100px auto", padding: "20px" }}>
            <h2>Página Privada ✅</h2>
            <p>👤 <strong>{user?.full_name}</strong></p>
            <p>📧 {user?.email}</p>
            <button onClick={() => { sessionStorage.removeItem("token"); navigate("/login"); }}
                style={{ marginTop: "20px", padding: "10px 20px", background: "#dc3545", color: "white", border: "none", cursor: "pointer", borderRadius: "4px" }}>
                Cerrar sesión
            </button>
        </div>
    );
};

export default Private;
