import { Link } from "react-router-dom";
import "../styles/NavSidebar.css";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSquareCheck } from '@fortawesome/free-solid-svg-icons';

const NavSidebar = () => {
  return (
    <div id="navsidebar-container">

      <Link to="/" className="link">
        <div class="d-flex w-100 align-items-center justify-content-between">
          Home
          <FontAwesomeIcon icon={faSquareCheck} />
        </div>
      </Link>

      <Link to="/personal-info" className="link">
        <div class="d-flex w-100 align-items-center justify-content-between">
          Personal Information
          <FontAwesomeIcon icon={faSquareCheck} />
        </div>
      </Link>

      <Link to="/experience" className="link">
        <div class="d-flex w-100 align-items-center justify-content-between">
          Experience
          <FontAwesomeIcon icon={faSquareCheck} />
        </div>
      </Link>

      <Link to="/education" className="link">
        <div class="d-flex w-100 align-items-center justify-content-between">
          Education
          <FontAwesomeIcon icon={faSquareCheck} />
        </div>
      </Link>

      <Link to="/skills" className="link">
        <div class="d-flex w-100 align-items-center justify-content-between">
          Skills
          <FontAwesomeIcon icon={faSquareCheck} />
        </div>
      </Link>

      <Link to="/summary" className="link">
        <div class="d-flex w-100 align-items-center justify-content-between">
          Summary
          <FontAwesomeIcon icon={faSquareCheck} />
        </div>
      </Link>

      <Link to="/counter" className="link">
        <div class="d-flex w-100 align-items-center justify-content-between">
          Counter
          <FontAwesomeIcon icon={faSquareCheck} />
        </div>
      </Link>

      <Link to="/cv-form" className="link">
        <div class="d-flex w-100 align-items-center justify-content-between">
          complete CV form to test
          <FontAwesomeIcon icon={faSquareCheck} />
        </div>
      </Link>

    </div>
  )
}

export default NavSidebar;