import React from "react";

const LabelAtom = ({ boundTo, label, children }) => {
    return (
        <label htmlFor={boundTo} className="form-label">
            {label}
            {children}
        </label>
    );
};

export default LabelAtom;
