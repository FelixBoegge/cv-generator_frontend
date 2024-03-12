import React from "react";
import { Link } from "react-router-dom";

const LinkButtonAtom = ({
    textOnButton,
    iconLeft,
    iconRight,
    address,
    onclick,
    id,
    style
}) => {


    return (
        <Link to={address} id={id}
            onClick={onclick}
            className="btn btn-outline-primary col-lg-3"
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