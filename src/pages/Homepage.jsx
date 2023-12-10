import axios from "axios";
import LinkButtonAtom from "../components/Atoms/LinkButtonAtom";
import "../styles/Webpage.css";
import { useEffect, useState } from "react";
import CVCard from "../components/Cards/CVCard";

const Homepage = () => {

  const apiPathGetCVs = "http://localhost:8088/api/v1/cv-template";

  const [allCVs, setAllCVs] = useState([]);

  const streamSkills = {
    technical: ["Java", "HTML/CSS/JavaScript", "Junit", "Eclipse", "Maven", "Git", "MySQL", "UML"],
    business: ["MySQL", "BPMN", "UML"]
  };

  useEffect(() => {
    axios
    .get(apiPathGetCVs)
    .then((response) => setAllCVs(response.data))
    .catch((error) => console.error("CVs could not be retrieved.", error));
  }, []);

 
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

      <div className="all-cvs-container">
        {allCVs.map((CV) => (
          <div className="single-cv-container" key={CV.id}>
            <CVCard
              data={CV}
              streamSkills={streamSkills[CV.stream]}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Homepage;