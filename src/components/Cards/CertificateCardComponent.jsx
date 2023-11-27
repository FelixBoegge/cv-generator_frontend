import "../../styles/Card.css";

const CertificateCardComponent = (props) => {

  return (
    <div className="skill-card-container">
        <ul>
        
          {props.data.map((certificate) => (
            <li className="skills-list-item" key={certificate.id}>{certificate.certificateName}
              <span className="delete-button-small">
                <div className="delete-button-small_stem"></div>
                <div className="delete-button-small_stem right"></div>
              </span>
            </li>
          ))}
        </ul>
    </div>
  )
}

export default CertificateCardComponent;
