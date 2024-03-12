import DeleteButtonSmall from "../Atoms/DeleteButtonSmall";
import { toast } from "react-toastify";
import "../../styles/Button.css";

/**
 * DraftKeyFeatureCardComponent Component
 *
 * The DraftKeyFeatureCardComponent is a card component used inside the {@link CVExperienceFormComponent} to display a key feature in a draft or temporary state.
 * It includes a feature name and a small delete button to remove the key feature.
 *
 * @component
 * @param {Object} props - The properties of the component.
 * @param {string} props.keyFeature - The key feature to be displayed on the card.
 * @param {number} props.id - The unique identifier associated with the key feature.
 * @param {Function} props.deleteKeyFeature - A function to delete the key feature when the delete button is clicked.
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * The DraftKeyFeatureCardComponent is typically used in scenarios where users are creating or editing content, and key features
 * are temporarily stored in a draft state. The component provides a visual representation of the key feature and an option to
 * delete it from the draft when the user clicks the delete button. A toast notification is displayed to indicate that the key
 * feature has been deleted.
 *
 * @see {@link DeleteButtonSmall}
 *
 */

const DraftKeyFeatureCardComponent = (props) => {

  const deleteFeature = (event) => {
    event.preventDefault();

    toast.success("deleted Key Feature", {
      position: toast.POSITION.TOP_CENTER,
      autoClose: 3000,
      hideProgressBar: true,
      style: { background: 'grey', color: 'white' }
    });
    props.deleteKeyFeature(props.id);

  }

  return (
    <div style={{ position: 'relative' }}>
      {props.keyFeature}
      <DeleteButtonSmall
        identifier={(props.elementType) + "" + (props.id + 1)}
        className="delete-button-small"
        onClick={deleteFeature}
      />
    </div>
  );
};

export default DraftKeyFeatureCardComponent;