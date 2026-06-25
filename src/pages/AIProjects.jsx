import { useNavigate } from "react-router-dom";

function AIProjects() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <button onClick={() => navigate("/")}>
        Home page
      </button>

      <h1>AI Projects</h1>

      <ul>
        <li>Predictive Maintenance</li>
        <li>Smart Irrigation</li>
        <li>Load Forecasting</li>
        <li>Fault Detection</li>
      </ul>
    </div>
  );
}

export default AIProjects;