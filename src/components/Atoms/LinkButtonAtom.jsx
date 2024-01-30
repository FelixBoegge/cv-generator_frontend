import React from "react";
import { Link } from "react-router-dom";

const LinkButtonAtom = ({
    textOnButton,
    iconLeft,
    iconRight,
    address,
    onclick,
    id
}) => {


    return (
        <Link to={address}>
            <button
                id={id}
                onClick={onclick}
                className="btn btn-outline-primary"
            >
                {iconLeft && <span className="me-2">
                    <i> {iconLeft} </i>
                </span>}
                {textOnButton}
                {iconRight && <span className="ms-2">
                    <i> {iconRight} </i>
                </span>}
            </button>
        </Link>
    );
};

export default LinkButtonAtom;