import React, { useState } from "react";
import AvatarEditor from "react-avatar-editor";

import FormInputMolecule from "./FormInputMolecule";

import { useDispatch } from "react-redux";
import { setProfilePicture } from "../../features/userSlice";

/**
 * ProfilePictureUploader Component
 *
 * The ProfilePictureUploader component allows users to upload and edit their profile picture.
 * It includes functionalities such as choosing an image file, cropping, and adjusting the zoom level.
 * The component uses the AvatarEditor library to provide a user-friendly interface for image manipulation.
 *
 * @component
 * @param {Object} props - The properties of the component.
 * @param {function} props.onProfilePictureChange - Callback function to handle changes to the profile picture.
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


// const FileInputAtom = ({ onChange, value, ...restProps }) => (
//   <input type="file" onChange={onChange} value={value} {...restProps} />
// );

const ProfilePictureUploader = (props) => {
  const dispatch = useDispatch();
  const [selectedFile, setSelectedFile] = useState(null);
  const [editor, setEditor] = useState(null);
  const [scale, setScale] = useState(1);
  const [croppedBase64, setCroppedBase64] = useState(null);
  // const [roundedBlob, setRoundedBlob] = useState(null);

  const handleCvInputChange = async (e) => {
    const file = e.target.files[0];

    const maxSizeInMB = 5;
    const maxSizeInBytes = maxSizeInMB * 1024 * 1024; // Convert MB to bytes
    if (file.size > maxSizeInBytes) {
      alert(`The file size exceeds the maximum limit of ${maxSizeInMB}MB.`);

      e.target.value = "";
      setSelectedFile(null);
      return;
    }


    if (file && /\.(jpg|jpeg|png)$/i.test(file.name)) {
      setSelectedFile(file);

      // const reader = new FileReader();
      // reader.onload = async () => {
      //   const base64Data = reader.result.split(",")[1]; // Reading the Base64 content itself

      //   // Passing Base64 data instead of the file object itself
      //   props.onProfilePictureChange({
      //     target: {
      //       name: "profilePicture",
      //       value: base64Data,
      //     },
      //   });
      // };

      // reader.readAsDataURL(file);
    } else {
      alert("Invalid file format. Supported formats: JPG,JPEG,PNG");
    }
  };

  const handleScaleChange = (e) => {
    const newScale = parseFloat(e.target.value);
    setScale(newScale);
  };

  const handleSave = async (event) => {
    if (editor) {
      const canvas = editor.getImage();
      const blob = await new Promise((resolve) =>
        canvas.toBlob(resolve, "image/png")
      );

      // Cut to a circle
      const roundedBlob = await cropImageToCircle(blob);
      // setRoundedBlob(roundedBlob);

      // Transfer to base64
      const reader = new FileReader();
      reader.onload = async () => {
        const base64Data = reader.result.split(",")[1];

        setCroppedBase64(base64Data);

        dispatch(setProfilePicture(base64Data));

        // Pass base64
        props.onProfilePictureChange({
          target: {
            name: "profilePicture",
            value: {
              base64: base64Data,
              // type: selectedFile.type, // info about type of pic
            },
          },
        });
      };

      reader.readAsDataURL(roundedBlob);

      // const croppedFile = new File([roundedBlob], "croppedImage.png", {
      //   type: "image/png",
      // });

      // setSelectedFile(croppedFile);

      // // Adding an image to the body element
      // const image = new Image();
      // image.src = URL.createObjectURL(roundedBlob);
      // document.body.appendChild(image);

      if (event && event.preventDefault) {
        event.preventDefault();
      }
    }
    props.onClose();
  };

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

  /* const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please choose a file");
      return;
    }

    const maxSizeInBytes = 5 * 1024 * 1024; // 5 MB
    if (selectedFile.size > maxSizeInBytes) {
      alert("The file size exeeds 5MB.");
      return;
    }

    const formData = new FormData();
    formData.append("profilePicture", selectedFile);

    try {
      const response = await axios.post(
        "/api/v1/profile-picture/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Upload successful", response.data);
    } catch (error) {
      console.error("Error uploading", error);
    }
  }; */

  return (
    <div className="image-uploader-window">
      <FormInputMolecule
        id="profilePicture"
        onChange={handleCvInputChange}
        type="file"
        name="profilePicture"
        label="Profile Picture"
        accept="image/*"
      /*  errorMessage={props.errorMessage} */
      />
      {/* <label>
        Profile Picture
        <FileInputAtom id="profile-picture" onChange={handleCvInputChange} type="file" accept="image/*" name="profilePicture" />
      </label> */}

      {selectedFile && (
        <div>
          <AvatarEditor
            ref={(ref) => setEditor(ref)}
            image={selectedFile}
            width={200}
            height={200}
            border={50}
            color={[0, 0, 255, 0.6]} // Background color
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

          <button id="pictureSaveButton" onClick={handleSave}>Save</button>

          {/* This part shows cropped picture and size of picture */}
          {/*
          <p>Size: {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
          {croppedBase64 && (
            <img
              src={`data:image/png;base64,${croppedBase64}`}
              alt="Preview"
              style={{
                maxWidth: "15%",
                height: "auto",
                // border: "1px solid",
                // borderColor: "black",
              }}
            // onClick={() => {
            //   const newWindow = window.open();
            //   newWindow.document.write(
            //     '<img src="' + URL.createObjectURL(roundedBlob) + '" />'
            //   );
            // }}
            />
          )}
          */}

        </div>
      )}
      <button onClick={props.onClose}>Close</button>
    </div>
  );
};

export default ProfilePictureUploader;
