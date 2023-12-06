import "../../styles/Card.css";
import { useDispatch } from "react-redux";

import DeleteButtonSmall from "../Atoms/DeleteButtonSmall";
import EditButtonSmall from "../Atoms/EditButtonSmall";
import { deleteCertificate } from "../../features/certificateSlice";
import { useNavigate } from "react-router-dom";


const CertificateCardComponent = (props) => {

  const dispatch = useDispatch();
  const navigate = useNavigate();


  return (
    <div className="skill-card-container">
        <ul>
          {props.data.map((certificate) => (
            <li className="skills-list-item" key={certificate.id}>
              {certificate.certificateName}
              <DeleteButtonSmall onClick={(event) => {
                event.preventDefault();
                dispatch(deleteCertificate(certificate.id));
              }} />
              <EditButtonSmall onClick={(event) => {
                event.preventDefault();
                navigate("/skills");
              }} />
            </li>
          ))}
        </ul>
    </div>
  )
}

export default CertificateCardComponent;
