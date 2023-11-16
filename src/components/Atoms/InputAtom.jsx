import React from "react";

const InputAtom = ({
    id,
    onChange,
    type,
    name,
    placeholder,
    value,
    accept
}) => {
    return (
        <input
            className="form-control"
            id={id}
            onChange={onChange}
            type={type}
            name={name}
            value={value}
            placeholder={placeholder}
            accept={accept}
            required
        />
    );
};

export default InputAtom;