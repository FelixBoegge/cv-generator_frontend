import React from "react";
import { Link } from "react-router-dom";

const LinkButtonAtom = ({
    textOnButton,
    iconLeft,
    iconRight,
    address,
    onclick,
    id,
    style,
    className = "btn btn-outline-primary col-lg-3"
}) => {


    return (
        <Link to={address} id={id}
            onClick={onclick}
            className={className}
            style={style}>

            {iconLeft && <span className="me-2">
                <i> {iconLeft} </i>
            </span>}
            {textOnButton}
            {iconRight && <span className="ms-2">
                <i> {iconRight} </i>
            </span>}
        </Link>
    );
};

export default LinkButtonAtom;