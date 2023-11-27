import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../features/counter/counterSlice';

import personalInfoReducer from "../features/personalInfoSlice";
import experienceReducer from "../features/experienceSlice";
import educationReducer from "../features/educationSlice";
import skillReducer from "../features/skillSlice";
import certificateReducer from "../features/certificateSlice";
import languageReducer from "../features/languageSlice";
import interestReducer from '../features/interestSlice';

// WE MUST import store from './app/store'; IN index.js TO USE REACT!!!!!

//this is our REDUX STORE - we create it using configureStore()
// we need to pass reducer as argument
export default configureStore({
        reducer: {                  // - in here we pass reducers
                counter: counterReducer,
                personalInfo: personalInfoReducer,
                experience: experienceReducer,
                education: educationReducer,
                skill: skillReducer,
                certificate: certificateReducer,
                language: languageReducer,
                interest: interestReducer
                
                // counter means we have state.counter section in Redux state object
                // counterReducer is function which can update state.counter when dispatched
                // counterReducer we get from counterSlice




                // SLICE - collection or reducers for a single feature in app, e.g.:
                //users: usersReducer,      // - slice
                //posts: postsReducer,      // - slice
                //comments: CommentsReducer // - slice
        }
})