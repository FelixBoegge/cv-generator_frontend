import { Link } from "react-router-dom";
import "../styles/NavSidebar.css";

const NavSidebar = () => {
  return (
    <div id="navsidebar-container">

      <Link to="/" className="link">
        <div class="d-flex w-100 align-items-center justify-content-between">
          <span>Home</span>
          <i
            className="fa-square-check fa-regular fa-square-check"
            aria-hidden="true"
          ></i>
        </div></Link>
      <Link to="/counter" className="link">Counter</Link>
      <Link to="/personal-info" className="link">Personal Information</Link>
      <Link to="/experience" className="link">Experience</Link>
      <Link to="/education" className="link">Education</Link>
      <Link to="/skills" className="link">Skills</Link>
      <Link to="/cv-form" className="link">complete CV form to test</Link>
    </div>
  )
}

export default NavSidebar;