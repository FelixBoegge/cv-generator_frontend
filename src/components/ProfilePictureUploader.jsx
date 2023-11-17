import React, { useState } from 'react';
import axios from 'axios';

import FormInputMolecule from './Molecules/FormInputMolecule';

// const FileInputAtom = ({ onChange, value, ...restProps }) => (
//   <input type="file" onChange={onChange} value={value} {...restProps} />
// );

const ProfilePictureUploader = ({ onProfilePictureChange }) => {
  const [selectedFile, setSelectedFile] = useState(null);

  const handleCvInputChange = (e) => {
    const file = e.target.files[0];
    if (file && /\.(jpg|jpeg|png)$/i.test(file.name)) {
      setSelectedFile(file);
      onProfilePictureChange(file);
    } else {
      alert('Invalid file format. Supported formats: JPG,JPEG,PNG');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert('Please choose a file');
      return;
    }

    const maxSizeInBytes = 5 * 1024 * 1024; // 5 MB
    if (selectedFile.size > maxSizeInBytes) {
      alert('The file size exeeds 5MB.');
      return;
    }

    const formData = new FormData();
    formData.append('profilePicture', selectedFile);

    try {
      const response = await axios.post('/api/v1/profile-picture/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      console.log('Upload successful', response.data);
    } catch (error) {
      console.error('Error uploading', error);
    }
  };

  return (
    <div>

      <FormInputMolecule
        id="profilePicture"
        onChange={handleCvInputChange}
        type="file"
        name="profilePicture"
        label="Profile Picture Name"
        accept="image/*"
        errorMessage={null}
      />
      {/* <label>
        Profile Picture
        <FileInputAtom id="profile-picture" onChange={handleCvInputChange} type="file" accept="image/*" name="profilePicture" />
      </label> */}


      {selectedFile && (
        <div>
          <p>Size: {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
          <img src={URL.createObjectURL(selectedFile)} alt="Preview" style={{ maxWidth: '20%', height: 'auto' }} />
        </div>
      )}

    </div>
  );
};

export default ProfilePictureUploader;