import React, { useState } from "react";
import LabelAtom from "../Atoms/LabelAtom";
import InputAtom from "../Atoms/InputAtom";
import TextAreaAtom from "../Atoms/TextAreaAtom";

import "../../styles/style.css";
import ButtonAtom from "../Atoms/ButtonAtom";

/**
 * FormInputMolecule Component
 *
 * The FormInputMolecule component provides a flexible form input field with optional features such as labels, text areas, buttons, and error messages.
 *
 * @component
 * @returns {JSX.Element} - React element
 *
 * @props
 * @param {string} id - The unique identifier for the input field.
 * @param {function} onChange - The callback function to handle input changes.
 * @param {string} type - The type of input field (e.g., text, number).
 * @param {string} name - The name of the input field.
 * @param {string} placeholder - The placeholder text for the input field.
 * @param {string} value - The current value of the input field.
 * @param {string} label - The label associated with the input field.
 * @param {string} accept - The file types accepted in case of file input.
 * @param {boolean} useTextarea - A flag indicating whether to use a text area instead of a regular input field.
 * @param {string} errorMessage - The error message to display if there is an issue with the input.
 * @param {boolean} useButton - A flag indicating whether to include a button in the input field.
 * @param {string} textOnButton - The text to display on the button.
 * @param {function} onClickButton - The callback function when the button is clicked.
 * @param {string} lookButton - The visual style of the button.
 * @param {number} min - The minimum value for the input (applicable for number inputs).
 * @param {number} max - The maximum value for the input (applicable for number inputs).
 *
 * @remarks
 * This component can be used to create various form input fields with different configurations, including buttons and error messages.
 * - It supports both regular input fields and text areas based on the `useTextarea` prop.
 * - Buttons can be included using the `useButton` prop, and their appearance can be customized with the `lookButton` prop.
 * - Error messages are displayed beneath the input field when the `errorMessage` prop is provided.
 */
const LettersOnlyFields = [
    "firstName", "lastName", "jobTitle", "companyPlace", "degree", "keySkill",
    "studyTitle", "universityName", "universityPlace", "thesisTitle", "competenceName",
    "interestName", "languageType", "certificate", "keyModule", "certificateName"
];

const obligatoryFieldsAsteriks = [
    "firstName", "lastName", "jobTitle", "companyPlace", "degree", "keySkill",
    "studyTitle", "universityName", "universityPlace", "thesisTitle", "companyName", "location", "stream", "profilePicture"
    , "certificate", "keyModule"
];
const FormInputMolecule = ({
    id,
    onChange,
    type,
    name,
    placeholder,
    value,
    label,
    accept,
    useTextarea,
    errorMessage,
    useButton,
    textOnButton,
    onClickButton,
    lookButton,
    min,
    max,
    showCharCount = false,
    usePrimaryInputComment

}) => {
    // State to manage character count
    const [charCount, setCharCount] = useState(value?.length || 0);
    const [inputError, setInputError] = useState('');
    const isRequired = obligatoryFieldsAsteriks.includes(name);


    const handleChange = (e) => {
        const inputValue = e.target.value;
        const lettersOnlyPattern = /^[A-Za-z\s]*$/;



        if (LettersOnlyFields.includes(name)) {

            if (!lettersOnlyPattern.test(inputValue) && inputValue !== "") {
                setInputError('Note: Only letters and spaces are allowed. Special characters and numbers are not permitted.');
            } else {
                setInputError(''); // Clear the error message if input is valid
            }
        }

        // Proceed with the original onChange handler regardless of the input validation
        if (inputValue.length <= 250) {
            onChange(e); // Update the input value and character count
            setCharCount(inputValue.length);
        }
        const isRequired = obligatoryFieldsAsteriks.includes(name);

    };


    return (
        <div className="mb-3">
            <LabelAtom boundTo={id} label={label}>
                {isRequired && <span style={{ color: 'red' }}> *</span>}
            </LabelAtom>
            <div className={useButton && "row g-3"}>
                <div className={useButton && "col"}>
                    {useTextarea
                        ?
                        <TextAreaAtom id={id} onChange={handleChange} name={name} placeholder={placeholder} value={value} maxLength="250"
                        />
                        :
                        <InputAtom id={id} onChange={handleChange} type={type} name={name} value={value} placeholder={placeholder} accept={accept} min={min} max={max} maxLength="250" />}

                    {showCharCount && <small className="text-muted">{charCount}/250</small>}


                </div>
                {useButton &&
                    <div className="col-sm-auto d-sm-block">
                        <ButtonAtom textOnButton={textOnButton} onClick={onClickButton} look={lookButton} id={id + "AddButton"} />
                    </div>
                }
            </div>
            {inputError && <div className="input-feedback">{inputError}</div>}
            {errorMessage && <p className="error-message">{errorMessage}</p>}

        </div>
    );
};

export default FormInputMolecule;