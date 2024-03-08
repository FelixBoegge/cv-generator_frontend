import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import "../styles/Webpage.css";
import CVCard from "../components/Cards/CVCard";
import ButtonAtom from "../components/Atoms/ButtonAtom";
import LinkButtonAtom from "../components/Atoms/LinkButtonAtom";

import { setLocation, setStream } from "../features/personalInfoSlice";
import { setExperience } from "../features/experienceSlice";
import { setEducation } from "../features/educationSlice";
import { setSkill } from "../features/skillSlice";
import { setCertificate } from "../features/certificateSlice";
import { setLanguage } from "../features/languageSlice";
import { setInterest } from "../features/interestSlice";
import { clearExperienceDraft } from "../features/experienceDraftSlice";
import { clearEducationDraft } from "../features/educationDraftSlice";
import { setStreamDependentSkills } from "../features/streamSkillSlice";
import { selectIsLoggedIn } from "../features/loggedInSlice";
import { selectUserData } from "../features/userSlice";
import { selectLoadedCvs } from "../features/loadedCvsSlice";
import { resetInputRules } from "../features/inputRulesSlice";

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

const Homepage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isLoggedIn = useSelector(selectIsLoggedIn);
  const yourUserData = useSelector(selectUserData);
  const yourCVs = useSelector(selectLoadedCvs);
  

  const ClickNewCV = (event) => {
    event.preventDefault();

    // clear form
    dispatch(clearExperienceDraft());
    dispatch(clearEducationDraft());
  
    // clear submitted elements
    dispatch(setLocation(""));
    dispatch(setStream(""));
    dispatch(setExperience([]));
    dispatch(setEducation([]));
    dispatch(setSkill([]));
    dispatch(setCertificate([]));
    dispatch(setLanguage([]));
    dispatch(setInterest([]));

    // reset stream- and location- specific data
    dispatch(setStreamDependentSkills([]));
    dispatch(resetInputRules());

    navigate("/personal-info");
  };

  return (
    <div id="body">
      <div className="homepage-title">Welcome to the FDM CV Generator</div>

      {!isLoggedIn &&
        <div>
          <div className="container d-grid gap-2 d-lg-flex  justify-content-lg-center">
            <LinkButtonAtom
              textOnButton="Login"
              address="/login"
              id="navigate-to-login"
            />
          </div>
          <div className="col-auto start-btn">
            <LinkButtonAtom
              textOnButton="Register"
              look="btn btn-primary btn-lg"
              address="/registration"
              id="navigate-to-registration"
            />
          </div>
        </div> 
      }

      {isLoggedIn &&
      <div className="col-auto start-btn">
        <ButtonAtom
          textOnButton="Create new CV"
          look="btn btn-primary btn-lg"
          onClick={ClickNewCV}
          id="newCVButton"
        />
      </div>}

      <div className="all-cvs-container">
        {yourCVs && yourCVs.map((CV, index) => (
          <div className="single-cv-container" key={index}>
            <CVCard
              data={CV}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Homepage;
