import { useNavigate } from "react-router-dom";

function Projects() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <button onClick={() => navigate("/")}>
        Home page
      </button>

      <h1>EEE Projects</h1>

      <ul>
        <li>Gas Leakage Detection</li>
        <li>Solar Tracking System</li>
        <li>Smart Energy Meter</li>
        <li>EV Charging Station</li>
      </ul>
    </div>
  );
}

export default Projects;