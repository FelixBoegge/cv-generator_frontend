import React, { useState } from "react";
import AvatarEditor from "react-avatar-editor";

import FormInputMolecule from "./FormInputMolecule";
import ButtonAtom from "../Atoms/ButtonAtom";

/**
 * ProfilePictureUploader Component
 *
 * The ProfilePictureUploader component allows users to upload and edit their profile picture.
 * It includes functionalities such as choosing an image file, cropping, and adjusting the zoom level.
 * The component uses the AvatarEditor library to provide a user-friendly interface for image manipulation.
 *
 * @component
 * @param {Object} props - The properties of the component.
 * @param {function} props.onProfilePictureSave - Callback function to handle changes to the profile picture.
 * @param {string} props.errorMessage - Error message to display for profile picture validation.
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * The ProfilePictureUploader component is composed of a file input for selecting an image, an AvatarEditor for cropping and scaling,
 * and additional controls for adjusting zoom and saving the edited image. It utilizes state hooks to manage selected files,
 * editor instance, scale, and cropped image data.
 *
 * @see {@link FormInputMolecule}
 * @see {@link AvatarEditor}
 */

const ProfilePictureUploader = (props) => {

  const [selectedFile, setSelectedFile] = useState(null);
  const [editor, setEditor] = useState(null);
  const [scale, setScale] = useState(1);


  // handles data input field
  const handleProfilePictureSelection = async (event) => {
    const file = event.target.files[0];

    const maxSizeInMB = 5;
    const maxSizeInBytes = maxSizeInMB * 1024 * 1024; // Convert MB to bytes
    if (file.size > maxSizeInBytes) {
      alert(`The file size exceeds the maximum limit of ${maxSizeInMB}MB.`);
      event.target.value = "";
      setSelectedFile(null);
      return;
    }

    if (file && /\.(jpg|jpeg|png)$/i.test(file.name)) {
      setSelectedFile(file);
    } else {
      alert("Invalid file format. Supported formats: JPG,JPEG,PNG");
    }
  };

  // sets scale according to position of slider on zoom-bar
  const handleScaleChange = (event) => {
    const newScale = parseFloat(event.target.value);
    setScale(newScale);
  };


  // handle cropping image to a circle
  const cropImageToCircle = async (imageBlob) => {
    return new Promise((resolve) => {
      const img = new Image();
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      img.onload = () => {
        const size = Math.min(img.width, img.height);
        canvas.width = size;
        canvas.height = size;
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(
          img,
          (img.width - size) / 2,
          (img.height - size) / 2,
          size,
          size,
          0,
          0,
          size,
          size
        );
        canvas.toBlob(resolve, "image/png");
      };
      img.src = URL.createObjectURL(imageBlob);
    });
  };

  // handle saving of profile picture
  // calls callback function 'onProfilePictureSave' which saves the image in local store in UserProfileCardComponent
  // and to userData in the Redux store
  const handleOnClickSave = async (event) => {
    if (editor) {
      const canvas = editor.getImage();
      const blob = await new Promise((resolve) =>
        canvas.toBlob(resolve, "image/png")
      );

      // Cut to a circle
      const roundedBlob = await cropImageToCircle(blob);

      // encode to base64 for image visualization in frontend
      const reader = new FileReader();
      reader.onload = async () => {
        const base64EncodedImage = reader.result.split(",")[1];

        // pass raw image and encoded image to UserProfileCardComponent
        props.onProfilePictureSave({
          target: {
            rawImage: roundedBlob,
            encodedImage: base64EncodedImage
          }
        });
      };
      reader.readAsDataURL(roundedBlob);
    }
    // closes profilePictureUploader when image is saved
    props.onCloseAfterSave();
  };


  // ______________________________________________________________________________________________
  return (
    <div className="image-uploader-window">
      <FormInputMolecule
        id="profilePicture"
        onChange={handleProfilePictureSelection}
        type="file"
        name="profilePicture"
        label="Profile Picture"
        accept="image/*"
      />
      
      {selectedFile && (
        <div>
          <AvatarEditor
            ref={(ref) => setEditor(ref)}
            image={selectedFile}
            width={200}
            height={200}
            border={50}
            //color={[0, 0, 255, 0.6]} // Background color
            color={[5, 5, 5, 0.8]} // Background color
            scale={scale}
            borderRadius={100}
          />

          <div>
            <label>Zoom: </label>
            <input
              id="pictureZoom"
              type="range"
              min="1"
              max="2"
              step="0.01"
              value={scale}
              onChange={handleScaleChange}
            />
          </div>

          <ButtonAtom
            textOnButton="Save"
            look="btn btn-primary btn-lg"
            onClick={handleOnClickSave}
            id="pictureSaveButton"
          />
        </div>
      )}
    </div>
  );
};

export default ProfilePictureUploader;
