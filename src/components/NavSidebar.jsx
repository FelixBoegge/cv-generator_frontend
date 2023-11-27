import { Link } from "react-router-dom";
import "../styles/NavSidebar.css";

const NavSidebar = () => {
  return (
    <div id="navsidebar-container">
      <Link to="/" className="link">Home</Link>
      <Link to="/personal-info" className="link">Personal Information</Link>
      <Link to="/experience" className="link">Experience</Link>
      <Link to="/education" className="link">Education</Link>
      <Link to="/skills" className="link">Skills</Link>
      <Link to="/summary" className="link">Summary</Link>
      <Link to="/counter" className="link">Counter</Link>
      <Link to="/cv-form" className="link">complete CV form to test</Link>
    </div>
  )
}

export default NavSidebar;