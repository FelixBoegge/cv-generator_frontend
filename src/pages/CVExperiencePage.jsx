import { useState } from "react";
import { createStore } from 'redux';

import H2TitleAtom from "../components/Atoms/H2TitleAtom";
import CVExperienceFormComponent from "../components/CVExperienceFormComponent";
import ExperienceCardComponent from "../components/ExperienceCardComponent";

const CVExperiencePage = () => {
  const [experienceList, setExperienceList] = useState([]);

  const addExperienceToList = (newExperience) => {
    setExperienceList([...experienceList, newExperience]);
  };

  // REDUX

  // create store
  const createStore = (reducer) => {
    let state;
    let listeners = [];

    const getState = () => state;

    const dispatch = (action) => {
      state = reducer(state, action);
      listeners.forEach(listener => listener());
    };

    const subscribe = (listener) => {
      listeners.push(listener);
      return () => {
        listeners = listeners.filter(l => l !== listener);
      };
    };

    dispatch({});

    return { getState, dispatch, subscribe };
  };

  // reducer
  const changeInputState = (state, action) => {
    switch (action.type) {
      case 'SET_JOB_TITLE':
        return 0;
    }
  }




  return (
    <div>
      <div className="h-100 p-5 mb-4 bg-body rounded-3">
        <div className="hint-info">
          <H2TitleAtom text="Experience" />
          <div className="green-box">
            <span className="white-icon">!</span>
            <div className="hint-message">
              In the "Experience" section, it is mandatory to complete all
              data. <br /> You can add more positions of your experience using the
              button "Add experience". <hr />
              <i>
                In the "key skill" field, enter what responsibilities you had
                for the position. <br /> By clicking the "Add" button, you will add
                more items describing your work experience.
              </i>
            </div>
          </div>
        </div>

        {experienceList.map((experience) => (
          <ExperienceCardComponent data={experience} />
        ))}
        
        <CVExperienceFormComponent callback={addExperienceToList} />
      </div>
    </div>
  )
}

export default CVExperiencePage;