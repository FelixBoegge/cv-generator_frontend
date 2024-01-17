import DeleteButtonSmall from "../Atoms/DeleteButtonSmall";
import { toast } from "react-toastify";
import "../../styles/Button.css";


const DraftKeyFeatureCardComponent = (props) => {

  const deleteFeature = (event) => {
    event.preventDefault();

    toast.info("deleted keyFeature", {
      position: toast.POSITION.TOP_CENTER,
      autoClose: 2000,
      hideProgressBar: true,
      style: { background: 'lightgreen' }
    });
    props.deleteKeyFeature(props.id);

  }

  return (
    <div style= {{ position: 'relative' }}>
      {props.keyFeature}
      <DeleteButtonSmall
        className="delete-button-small"
        onClick={deleteFeature}
      />
    </div>
  );
};

export default DraftKeyFeatureCardComponent;