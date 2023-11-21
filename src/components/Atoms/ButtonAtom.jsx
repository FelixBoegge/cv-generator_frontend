import React from "react";

const ButtonAtom = ({
    textOnButton,
    look,
    type,
    onClick
}) => {
    console.log(onClick);
    return (
        <button
            className={look}
            onClick={onClick}
            type={type}
        >
            {textOnButton}
        </button>
    );
};

export default ButtonAtom;