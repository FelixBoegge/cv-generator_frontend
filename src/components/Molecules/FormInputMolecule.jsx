import React from "react";
import LabelAtom from "../Atoms/LabelAtom";
import InputAtom from "../Atoms/InputAtom";
import TextAreaAtom from "../Atoms/TextAreaAtom";

import "../../styles/style.css";

const FormInputMolecule = ({
    id,
    onChange,
    type,
    name,
    placeholder,
    value,
    label,
    accept,
    textarea,
    errorMessage
}) => {
    return (
        <div className="mb-3">
            <LabelAtom boundTo={id} label={label} />

            {textarea
                ?
                <TextAreaAtom id={id} onChange={onChange} name={name} placeholder={placeholder} value={value}
                />
                :
                <InputAtom id={id} onChange={onChange} type={type} name={name} value={value} placeholder={placeholder} accept={accept} />}

            {errorMessage && <p className="error-message">{errorMessage}</p>}

        </div>
    );
};

export default FormInputMolecule;