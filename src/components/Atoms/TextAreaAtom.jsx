import React from "react";

const TextAreaAtom = ({
    id,
    onChange,
    name,
    placeholder,
    value,
}) => {
    return (
        <textarea
            className="form-control"
            id={id}
            onChange={onChange}
            name={name}
            placeholder={placeholder}
            value={value}
        />
    );
};

export default TextAreaAtom;