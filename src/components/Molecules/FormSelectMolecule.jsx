import React from "react";
import LabelAtom from "../Atoms/LabelAtom";
import SelectAtom from "../Atoms/SelectAtom";

import "../../styles/style.css";
import ButtonAtom from "../Atoms/ButtonAtom";

/**
 * FormSelectMolecule Component
 *
 * The FormSelectMolecule is a molecule component that combines a label, a select input, and an optional button in one unit.
 * It is designed for use in forms where users need to make a selection from a list of options.
 * used in: {@link LanguageFormComponent}
 * used in: {@link CVPersonalInfoFormComponent}
 *
 * @component
 * @param {Object} props - The properties of the component.
 * @param {string} props.id - The unique identifier for the select input.
 * @param {Function} props.onChange - A callback function to handle the change event of the select input.
 * @param {string} props.name - The name attribute for the select input.
 * @param {string} props.value - The current value of the select input.
 * @param {string} props.label - The label associated with the select input.
 * @param {Array} props.options - An array of options for the select input.
 * @param {string} props.errorMessage - An optional error message to display.
 * @param {boolean} props.useButton - A flag indicating whether to include an optional button next to the select input.
 * @param {string} props.textOnButton - The text to display on the optional button.
 * @param {Function} props.onClickButton - A callback function to handle the click event of the optional button.
 * @param {string} props.lookButton - The visual style (look) of the optional button.
 * @param {Function} props.showHideHandler - A callback function to handle showing/hiding based on user interaction.
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * The FormSelectMolecule is a versatile component suitable for use in various forms.
 * It combines a label, a select input, and an optional button in a structured layout.
 * The component allows customization of appearance and behavior based on the provided props.
 *
 * @see {@link LabelAtom}
 * @see {@link SelectAtom}
 * @see {@link ButtonAtom}
 */


const FormSelectMolecule = ({
    id,
    onChange,
    name,
    value,
    label,
    options,
    errorMessage,
    useButton,
    textOnButton,
    onClickButton,
    lookButton,
    showHideHandler, 
}) => {
    const handleChange = (event) => {
        onChange && onChange(event);
        showHideHandler && showHideHandler(event);
    };

    return (
        <div className="mb-3">
            <LabelAtom boundTo={id} label={label} />
            <div className={useButton && "row g-3"}>
                <div className={useButton && "col"}>
                    <SelectAtom id={id} onChange={handleChange} name={name} value={value} options={options} />
                </div>
                {useButton &&
                    <div className="col-sm-auto d-sm-block">
                        <ButtonAtom textOnButton={textOnButton} onClick={onClickButton} look={lookButton} />
                    </div>
                }
            </div>
            {errorMessage && <p className="error-message">{errorMessage}</p>}

        </div>
    );
};

export default FormSelectMolecule;

FormSelectMolecule.defaultProps = {
    options: []
};