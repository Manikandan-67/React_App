import { useNavigate } from "react-router-dom";

function AppCard({ icon, title, description, path }) {
  const navigate = useNavigate();

  return (
    <div className="card">
      <div className="icon">{icon}</div>

      <h2>{title}</h2>

      <p>{description}</p>

      <button
        onClick={() => navigate(path)}
      >
        Open
      </button>
    </div>
  );
}

export default AppCard;