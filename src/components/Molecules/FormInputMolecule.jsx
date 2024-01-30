import React from "react";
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
    max

}) => {
    return (
        <div className="mb-3">
            <LabelAtom boundTo={id} label={label} />
            <div className={useButton && "row g-3"}>
                <div className={useButton && "col"}>
                    {useTextarea
                        ?
                        <TextAreaAtom id={id} onChange={onChange} name={name} placeholder={placeholder} value={value}
                        />
                        :
                        <InputAtom id={id} onChange={onChange} type={type} name={name} value={value} placeholder={placeholder} accept={accept} min={min} max={max} />}
                </div>
                {useButton &&
                    <div className="col-sm-auto d-sm-block">
                        <ButtonAtom textOnButton={textOnButton} onClick={onClickButton} look={lookButton} id={id + "AddButton"} />
                    </div>
                }
            </div>
            {errorMessage && <p className="error-message">{errorMessage}</p>}

        </div>
    );
};

export default FormInputMolecule;