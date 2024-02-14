import "../../styles/Card.css";
import { useDispatch } from "react-redux";
import DeleteButtonSmall from "../Atoms/DeleteButtonSmall";
import { deleteCertificate } from "../../features/certificateSlice";


/**
 * CertificateCardComponent
 * 
 * The CertificateCardComponent displays a list of certificates in a card format.
 * Each certificate entry includes the certificate name and a small delete button for removing the certificate.
 *
 * @component
 * @param {Object} props - The properties of the component.
 * @param {Array} props.data - An array of certificates to be displayed.
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * This component is styled using the "Card.css" stylesheet and utilizes the {@link DeleteButtonSmall} atom
 * for the delete functionality. It receives an array of certificates as a prop and renders each certificate's
 * name along with a small delete button. Clicking the delete button triggers the removal of the corresponding certificate.
 * The component is designed for displaying certificates in a card-like format.
 *
 * @see {@link DeleteButtonSmall}
 * @see {@link deleteCertificate}
 * @see {@link CertificateSlice}
 */

const CertificateCardComponent = (props) => {

  const dispatch = useDispatch();

  return (
    <div className="skill-card-container">
      <ul>
        {props.data.map((certificate) => (
          <li className="skills-list-item" key={certificate.id}>
            {certificate.certificateName}
            <DeleteButtonSmall
              identifier={"Certificate" + certificate.id}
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
