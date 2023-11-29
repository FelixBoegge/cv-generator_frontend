import "../../styles/Card.css";
import { useDispatch } from "react-redux";

import DeleteButtonSmall from "../Atoms/DeleteButtonSmall";
import { deleteCertificate } from "../../features/certificateSlice";


const CertificateCardComponent = (props) => {

  const dispatch = useDispatch();

  const handleOnClickDelete = (event) => {
    event.preventDefault();

    dispatch(deleteCertificate(props.data.id));
  };


  return (
    <div className="skill-card-container">
        <ul>
        
          {props.data.map((certificate) => (
            <li className="skills-list-item" key={certificate.id}>{certificate.certificateName}
              <DeleteButtonSmall onClick={handleOnClickDelete} />
            </li>
          ))}
        </ul>
    </div>
  )
}

export default CertificateCardComponent;
