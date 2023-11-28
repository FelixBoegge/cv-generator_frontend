import LinkButtonAtom from "../components/Atoms/LinkButtonAtom";
import "../styles/Webpage.css";

const Homepage = () => {
  return (
    <div id="body">
      <div className="homepage-title">
        Welcome to the FDM CV Generator
      </div>

      <div className="col-auto start-btn">
        <LinkButtonAtom
          textOnButton="Start filling your CV"
          address="/personal-info"
        />
      </div>
    </div>
  )
}

export default Homepage;