import React from "react";

const SelectAtom = ({
    id,
    onChange,
    name,
    value,
    options
}) => {
    function createOption(option) {
        return <option value={option.toUpperCase()}>{option}</option>
    }

    return (
        <select
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            className="form-select"
        >
            <option value="">Select</option>
            {options.map(createOption)}
        </select>
    );
};

export default SelectAtom;