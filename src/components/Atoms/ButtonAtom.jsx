import React from "react";

const ButtonAtom = ({
    textOnButton,
    className,
    id,
    look,
    type,
    onClick
}) => {
    return (
        <button
            className={look}
            onClick={onClick}
            type={type}
            id={id}
        >
            {textOnButton}
        </button>
    );
};

export default ButtonAtom;