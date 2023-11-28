import { useSelector } from "react-redux";
import { selectFirstName, selectLastName, selectLocation, selectPicture, selectStream } from "../../features/personalInfoSlice";


const PersonalInfoCardComponent = () => {

  const firstName = useSelector(selectFirstName);
  const lastName = useSelector(selectLastName);
  const location = useSelector(selectLocation);
  const stream = useSelector(selectStream);
  const profilePicture = useSelector(selectPicture);


  return (
    <div className="card-container">
      <span className="delete-button">
        <div className="delete-button_stem"></div>
        <div className="delete-button_stem right"></div>
      </span>

      <div>
        {firstName} {lastName}
      </div>
      <div>
        {location.charAt(0) + location.substring(1).toLowerCase()}
      </div>
      <div>
        {stream.charAt(0) + stream.substring(1).toLowerCase()} Stream
      </div>
      <div>
        {profilePicture}
      </div>
    </div>
  )
}

export default PersonalInfoCardComponent;