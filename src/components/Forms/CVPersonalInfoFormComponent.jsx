import { useState } from "react";
import { useSelector, useDispatch } from "react-redux/";
import {
  setFirsName, setLastName, setLocation, setStream, setPicture,
  resetFirsName, resetLastName, resetLocation, resetStream, resetPicture,
  selectFirstName, selectLastName, selectLocation, selectStream, selectPicture
} from "../../features/personalInfoSlice";

import H2TitleAtom from "../Atoms/H2TitleAtom";
import LabelAtom from "../Atoms/LabelAtom";
import SelectAtom from "../Atoms/SelectAtom";
import FormInputMolecule from "../Molecules/FormInputMolecule";
import ProfilePictureUploader from "../ProfilePictureUploader";
import ButtonAtom from "../Atoms/ButtonAtom";

const CVPersonalInfoFormComponent = () => {

  // REDUX
  const firstName = useSelector(selectFirstName);
  const lastName = useSelector(selectLastName);
  const location = useSelector(selectLocation);
  const stream = useSelector(selectStream);
  const profilePicture = useSelector(selectPicture);

  const dispatch = useDispatch();
  // /REDUX

  const [personalInfoData, setPersonalInfoData] = useState({
    firstName: "",
    lastName: "",
    location: "",
    stream: "",
    profilePicture: null
  });

  const [errorMessage, setErrorMessage] = useState({
    firstName: "",
    lastName: "",
    location: "",
    stream: "",
    profilePicture: ""
  });

  // handle personal info input changes ____________________________________________________________________________
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setPersonalInfoData({ ...personalInfoData, [name]: value });

    if (event.type === 'file' && event.name === 'profilePicture') {
      const file = event.target.files[0];
      setPersonalInfoData({ ...personalInfoData, [event.name]: file });
    }

  };

  const sendPersonalData = (event) => {
    dispatch(setFirsName(personalInfoData.firstName));
    dispatch(setLastName(personalInfoData.lastName));
    dispatch(setLocation(personalInfoData.location));
    dispatch(setStream(personalInfoData.stream));
    dispatch(setPicture(personalInfoData.profilePicture));
  }

  // form document ________________________________________________________________________________________________
  return (
    <div>
      <div className="h-100 p-5 mb-4 bg-body rounded-3">


        {/*______________________________________________ Location ______________________________________________*/}
        <div>
          <LabelAtom boundTo="location" label="Location" />
          <SelectAtom
            id="location"
            name="location"
            value={personalInfoData.location}
            onChange={handleInputChange}
            options={["Germany", "International", "Poland"]}
          />
        </div>

        {/*_______________________________________________ Stream _______________________________________________*/}
        <div>
          <LabelAtom boundTo="stream" label="Stream" />
          <SelectAtom
            id="stream"
            name="stream"
            value={personalInfoData.stream}
            onChange={handleInputChange}
            options={["Technical", "Business"]}
          />
        </div>

        {/*_____________________________________________ First Name _____________________________________________*/}
        <FormInputMolecule
          id="firstName"
          onChange={handleInputChange}
          type="text"
          name="firstName"
          placeholder="John"
          value={personalInfoData.firstName}
          label="First Name"
          errorMessage={null}
        />

        {/*_____________________________________________ Last Name ______________________________________________*/}
        <FormInputMolecule
          id="lastName"
          onChange={handleInputChange}
          type="text"
          name="lastName"
          placeholder="Doe"
          value={personalInfoData.lastName}
          label="Last Name"
          errorMessage={null}
        />

        {/*___________________________________________ Profile Picture __________________________________________*/}
        <ProfilePictureUploader onProfilePictureChange={handleInputChange} />

      </div>
      <ButtonAtom textOnButton="Save" onClick={sendPersonalData} look="btn btn-primary" />
    </div>
  )
}

export default CVPersonalInfoFormComponent;