import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import UserProfileCardComponent from "../components/Cards/UserProfileCardComponent";

import { selectUserData, setUserData } from "../features/userSlice";

const ProfilePage = () => {

  const dispatch = useDispatch();

  const updateUserData = (userData) => {
    dispatch(setUserData(userData));
  };


  const userData = useSelector(selectUserData);

  // scroll to top of the page when entering the page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  return (
    <div className="container col-xl-10 col-xxl-8 px-4 py-5">
      <h2 className="mb-4">Welcome to your Profile Page, {userData.firstName}!</h2>
      <div className="h-100 p-5 mb-4 bg-body rounded-3">
        <UserProfileCardComponent userData={userData} setUserData={updateUserData} />
      </div>

  </div>
    
  )
};

export default ProfilePage;