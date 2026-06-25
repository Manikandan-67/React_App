import { useNavigate } from "react-router-dom";

function Placement() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <button onClick={() => navigate("/")}>
        Home page
      </button>

      <h1>Placement Preparation</h1>

      <ul>
        <li>Aptitude</li>
        <li>C Programming</li>
        <li>Java</li>
        <li>Interview Questions</li>
      </ul>
    </div>
  );
}

export default Placement;