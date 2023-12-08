import React from "react";
import LabelAtom from "../Atoms/LabelAtom";
import SelectAtom from "../Atoms/SelectAtom";

import "../../styles/style.css";
import ButtonAtom from "../Atoms/ButtonAtom";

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