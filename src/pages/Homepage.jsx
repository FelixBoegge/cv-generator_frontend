import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";

import "../styles/Webpage.css";
import CVCard from "../components/Cards/CVCard";
import ButtonAtom from "../components/Atoms/ButtonAtom";

import {
  setLocation,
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
import { selectIsLoggedIn, selectUserData, setFirstName, setUserData } from "../features/userSlice";
import Cookies from "js-cookie";
import { selectLoadedCvs, setLoadedCvs } from "../features/loadedCvsSlice";
import { isLabelWithInternallyDisabledControl } from "@testing-library/user-event/dist/utils";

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

  const yourUserInfoPath = "http://localhost:8088/api/v1/user/you";
  const yourCvsPath = "http://localhost:8088/api/v1/cv-template/your-cvs";

  const [isLoggedIn, setIsLoggedIn] = useState(useSelector(selectIsLoggedIn));
  const [userData, setUserData] = useState(useSelector(selectUserData));
  const [yourCVs, setYourCVs] = useState(useSelector(selectLoadedCvs));


  /* useEffect(() => {
    const fetchData = async () => {
      try {
        const userInfoResponse = await axios.get(yourUserInfoPath, {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${Cookies.get('jwt')}`
          },
        });
  
        dispatch(setIsLoggedIn(true));
        dispatch(setUserData(userInfoResponse.data));
        
        console.log("User Data was set");
  
        const yourCVsResponse = await axios.get(yourCvsPath, {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${Cookies.get('jwt')}`
          },
        });
  
        setYourCVs(yourCVsResponse.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
  
    if (isLoggedIn === true) {
      fetchData();
    } else {
      navigate("/login");
    }
  }, [isLoggedIn]); */

  // retrieve user's CVs
  useEffect(() => {
    if (isLoggedIn === true) {
      axios
        .get(yourCvsPath, {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${Cookies.get('jwt')}`
          },
        })
        .then((response) => {
          dispatch(setLoadedCvs(response.data));
          setYourCVs(response.data);
        })
        .catch((error) => console.error("CVs could not be retrieved.", error));
    } else {
      navigate("/login");
    }
  }, [isLoggedIn]);

  // retrieve user's data
  useEffect(() => {
    if (isLoggedIn === true) {
      axios
        .get(yourUserInfoPath, {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${Cookies.get('jwt')}`
          },
        })
        .then((response) => {
          dispatch(setIsLoggedIn(true));
          dispatch(setUserData(response.data));
          setUserData(response.data);
        })
        .catch((error) => console.error("User Info could not be retrieved", error));
    } else {
      navigate("/");
    }
  }, [isLoggedIn]);

  


  const ClickNewCV = (event) => {
    event.preventDefault();

    // clear form
    dispatch(clearExperienceDraft());
    dispatch(clearEducationDraft());
    dispatch(setStreamDependentSkills([]));
    dispatch(setLocation(""));
    dispatch(setStream(""));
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
          id="newCVButton"
        />
      </div>

      <div className="all-cvs-container">
        {yourCVs.map((CV) => (
          <div className="single-cv-container" key={CV.id}>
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
