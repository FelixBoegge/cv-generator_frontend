import thunk from "redux-thunk";
import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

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
import inputRulesReducer from "../features/inputRulesSlice"
import userReducer from '../features/userSlice';
import loggedInReducer from '../features/loggedInSlice';
import loadedCvsReducer from "../features/loadedCvsSlice";
import autoMergeLevel2 from "redux-persist/lib/stateReconciler/autoMergeLevel2";


const persistConfig = {
        key: 'root',
        storage: storage,
        stateReconciler: autoMergeLevel2
};

const persistedReducer = persistReducer(persistConfig, combineReducers({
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
        inputRules: inputRulesReducer,
        user: userReducer,
        loggedIn: loggedInReducer,
        loadedCvs: loadedCvsReducer
      }));

const store = configureStore({
        reducer: persistedReducer,
        middleware: [thunk]
});

export const persistor = persistStore(store);


/* //this is our REDUX STORE - we create it using configureStore()
// we need to pass reducer as argument
const store = configureStore({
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
                inputRules: inputRulesReducer,
                user: userReducer,
                loggedIn: loggedInReducer,
                loadedCvs: loadedCvsReducer


        },
        middleware: [thunk]
}); */

export default store;