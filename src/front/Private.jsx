import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { useEffect } from "react";

export default function Private() {
  const { store, dispatch } = useGlobalReducer();
  const navigate = useNavigate();

  useEffect(() => {
    if (!store.token) {
      navigate("/login");
    }
  }, [store.token]);

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    navigate("/login");
  };

  if (!store.token) return null;

  return (
    <div className="container mt-5 text-center">
      <h2>¡Bienvenido, {store.user?.full_name}! 👋</h2>
      <p className="text-muted">{store.user?.email}</p>
      <img
        src={store.user?.avatar_url}
        alt="avatar"
        className="rounded-circle my-3"
        width="80"
      />
      <br />
      <button className="btn btn-danger mt-3" onClick={handleLogout}>
        Cerrar sesión
      </button>
    </div>
  );
}