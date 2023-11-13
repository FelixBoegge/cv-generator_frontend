import React from "react";

import "../../styles/"

const ButtonAtom = ({
    type,
    textOnButton,
    size,
}) => {
    return (
        <button
            className="button"
            type={type}
        >
            {textOnButton}
        </button>
    );
};

ButtonAtom.defaultProps = {
    className: "btn btn-outline-success m-2",
    type: "submit",
    textOnButton: "Button",
};

export default ButtonAtom;