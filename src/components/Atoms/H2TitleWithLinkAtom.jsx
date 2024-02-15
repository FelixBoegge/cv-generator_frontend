import React from "react";
import { Link } from "react-router-dom";

import "../../styles/Texts.css";

const H2TitleAtom = ({
    text,
    address,
    id
}) => {
    return (
        <Link id={id} to={address} className="title-link">
            <h2 className="m-0 p-0 lh-1 mb-3">
                {text}
            </h2>
        </Link>

    );
};

export default H2TitleAtom;