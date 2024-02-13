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
import authSliceReducer from "../features/authSlice";


//this is our REDUX STORE - we create it using configureStore()
// we need to pass reducer as argument
export default configureStore({
        reducer: {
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
                minMaxNumberInput: minMaxNumberInputReducer,
                accessToken: authSliceReducer
        }
});