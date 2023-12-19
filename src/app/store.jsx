import { configureStore } from '@reduxjs/toolkit';

import personalInfoReducer from "../features/personalInfoSlice";
import experienceReducer from "../features/experienceSlice";
import experienceDraftReducer from '../features/experienceDraftSlice';
import educationReducer from "../features/educationSlice";
import educationDraftReducer from "../features/educationDraftSlice";
import skillReducer from "../features/skillSlice";
import streamSkillSliceReducer from "../features/streamSkillSlice";
import certificateReducer from "../features/certificateSlice";
import languageReducer from "../features/languageSlice";
import interestReducer from "../features/interestSlice";
import idCounterReducer from "../features/idCounterSlice";
import minMaxNumberInputReducer from '../features/minMaxNumberInputSlice';

// WE MUST import store from './app/store'; IN index.js TO USE REACT!!!!!

//this is our REDUX STORE - we create it using configureStore()
// we need to pass reducer as argument
export default configureStore({
        reducer: {                  // - in here we pass reducers
                personalInfo: personalInfoReducer,
                experience: experienceReducer,
                experienceDraft: experienceDraftReducer,
                education: educationReducer,
                educationDraft: educationDraftReducer,
                skill: skillReducer,
                streamDependentSkills: streamSkillSliceReducer,
                certificate: certificateReducer,
                language: languageReducer,
                interest: interestReducer,
                idCounter: idCounterReducer,
                minMaxNumberInput: minMaxNumberInputReducer

                
                // counter means we have state.counter section in Redux state object
                // counterReducer is function which can update state.counter when dispatched
                // counterReducer we get from counterSlice




                // SLICE - collection or reducers for a single feature in app, e.g.:
                //users: usersReducer,      // - slice
                //posts: postsReducer,      // - slice
                //comments: CommentsReducer // - slice
        }
})