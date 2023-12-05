import React from "react";
import LabelAtom from "../Atoms/LabelAtom";
import InputAtom from "../Atoms/InputAtom";
import TextAreaAtom from "../Atoms/TextAreaAtom";

import "../../styles/style.css";
import ButtonAtom from "../Atoms/ButtonAtom";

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
                        <ButtonAtom textOnButton={textOnButton} onClick={onClickButton} look={lookButton} />
                    </div>
                }
            </div>
            {errorMessage && <p className="error-message">{errorMessage}</p>}

        </div>
    );
};

export default FormInputMolecule;