import { useNavigate } from "react-router-dom";

function Courses() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <button onClick={() => navigate("/")}>
        Home page
      </button>

      <h1>Courses</h1>

      <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>React</li>
      </ul>
    </div>
  );
}

export default Courses;