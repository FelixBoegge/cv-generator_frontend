import "../../styles/Card.css";
import { useDispatch } from "react-redux";
import DeleteButtonSmall from "../Atoms/DeleteButtonSmall";
import { deleteCertificate } from "../../features/certificateSlice";


const CertificateCardComponent = (props) => {

  const dispatch = useDispatch();

  return (
    <div className="skill-card-container">
        <ul>
          {props.data.map((certificate) => (
            <li className="skills-list-item" key={certificate.id}>
              {certificate.certificateName}
              <DeleteButtonSmall
                className="delete-button-small"
                onClick={(event) => {
                  event.preventDefault();
                  dispatch(deleteCertificate(certificate.id));
                }}
              />
            </li>
          ))}
        </ul>
    </div>
  )
}

export default CertificateCardComponent;
