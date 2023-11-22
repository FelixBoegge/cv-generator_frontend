import { Link } from "react-router-dom";

const NavSidebar = () => {
  return (
    <div>
      <Link to="/" className="link">Home</Link>
      <Link to="/personal-info" className="link">Personal Information</Link>
      <Link to="/experience" className="link">Experience</Link>
      <Link to="/education" className="link">Education</Link> 
    </div>
  )
}

export default NavSidebar;