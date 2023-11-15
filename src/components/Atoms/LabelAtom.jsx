import React from "react";

const LabelAtom = ({ boundTo, label }) => {
    return (
        <label htmlFor={boundTo} className="form-label">
            {label}
        </label>
    );
};

export default LabelAtom;
