import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";

import "../styles/Webpage.css";
import CVCard from "../components/Cards/CVCard";
import ButtonAtom from "../components/Atoms/ButtonAtom";

import {
  setFirsName,
  setLastName,
  setLocation,
  setProfilePicture,
  setStream,
} from "../features/personalInfoSlice";
import { setExperience } from "../features/experienceSlice";
import { setEducation } from "../features/educationSlice";
import { setSkill } from "../features/skillSlice";
import { setCertificate } from "../features/certificateSlice";
import { setLanguage } from "../features/languageSlice";
import { setInterest } from "../features/interestSlice";
import { clearExperienceDraft } from "../features/experienceDraftSlice";
import { clearEducationDraft } from "../features/educationDraftSlice";
import { setStreamDependentSkills } from "../features/streamSkillSlice";

/**
 * Homepage
 *
 * The Homepage serves as the entry point of the FDM CV Generator application.
 * It displays a welcome message, allows users to create a new CV, and lists existing CVs.
 * CVs are fetched from the server, and each CV is displayed using the CVCard component.
 *
 * @component
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * The Homepage provides the following functionality:
 * - Displays a welcome message and a "Create new CV" button.
 * - Retrieves existing CVs from the server and displays them using the CVCard component.
 * - Clicking "Create new CV" clears the form and navigates to the personal information input page.
 *
 * @see {@link CVCard}
 * @see {@link ButtonAtom}
 */

const handleGetProfilePicture = async (profilePictureId) => {
  try {
    const response = await axios.get(
      `http://localhost:8088/api/v1/profile-picture/${profilePictureId}`,
      {
        responseType: "arraybuffer",
      }
    );

    const contentType = response.headers["content-type"];
    const arrayBufferView = new Uint8Array(response.data);
    const blob = new Blob([arrayBufferView], { type: contentType });
    const imageUrl = URL.createObjectURL(blob);

    return imageUrl;
  } catch (error) {
    console.error("Error fetching profile picture:", error);
    return null;
  }
};

const Homepage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const apiPathGetCVs = "http://localhost:8088/api/v1/cv-template";

  const [allCVs, setAllCVs] = useState([]);

  useEffect(() => {
    axios
      .get(apiPathGetCVs)
      .then((response) => setAllCVs(response.data))
      .catch((error) => console.error("CVs could not be retrieved.", error));
  }, []);

  const ClickNewCV = (event) => {
    event.preventDefault();

    // clear form
    dispatch(clearExperienceDraft());
    dispatch(clearEducationDraft());
    dispatch(setStreamDependentSkills([]));
    dispatch(setFirsName(""));
    dispatch(setLastName(""));
    dispatch(setLocation(""));
    dispatch(setStream(""));
    dispatch(setProfilePicture(null));
    dispatch(setExperience([]));
    dispatch(setEducation([]));
    dispatch(setSkill([]));
    dispatch(setCertificate([]));
    dispatch(setLanguage([]));
    dispatch(setInterest([]));

    navigate("/personal-info");
  };

  return (
    <div id="body">
      <div className="homepage-title">Welcome to the FDM CV Generator</div>

      <div className="col-auto start-btn">
        <ButtonAtom
          textOnButton="Create new CV"
          look="btn btn-primary btn-lg"
          onClick={ClickNewCV}
        />
      </div>

      <div className="all-cvs-container">
        {allCVs.map((CV) => (
          <div className="single-cv-container" key={CV.id}>
            <CVCard
              data={CV}
              /* streamSkills={streamSkills[CV.stream]} */
              handleGetProfilePicture={handleGetProfilePicture}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Homepage;
