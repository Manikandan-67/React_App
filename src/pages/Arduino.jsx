import { useNavigate } from "react-router-dom";

function Arduino() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <button onClick={() => navigate("/")}>
        Home page
      </button>

      <h1>Arduino Projects</h1>

      <ul>
        <li>LED Blinking</li>
        <li>Smart Home</li>
        <li>Gas Leakage Detection</li>
        <li>IoT Monitoring</li>
      </ul>
    </div>
  );
}

export default Arduino;