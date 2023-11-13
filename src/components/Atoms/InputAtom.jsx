import React from "react";

const InputAtom = ({
    id,
    onChange,
    type,
    name,
    placeholder,
    value
}) => {
    return (
        <input
            id={id}
            onChange={onChange}
            type={type}
            name={name}
            placeholder={placeholder}
            value={value}
        />
    );
};

const FileInputAtom = ({
    id,
    onChange,
    type,
    accept,
    name,
    value
}) => {
    return (
        <input
            id={id}
            onChange={onChange}
            type={type}
            accept={accept}
            name={name}
            value={value}
        />
    );
};

const TextAreaAtom = ({
    onChange,
    name,
    placeholder,
    value,
}) => {
    return (
        <textarea
            onChange={onChange}
            name={name}
            placeholder={placeholder}
            value={value}
        />
    );
};

export default InputAtom;
export { FileInputAtom, TextAreaAtom };