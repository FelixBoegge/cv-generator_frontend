import React from "react";
import { useState } from "react";

import H2TitleAtom from "../Atoms/H2TitleAtom";

const TitleHintMolecule = ({ title, hint, additionalHint }) => {
    const [isHintShown, setIsHintShown] = useState(false);

    return (
        <div className="hint-info">
            <H2TitleAtom text={title} />
            <div className="green-box"
                onMouseEnter={() => setIsHintShown(true)}
                onMouseLeave={() => setIsHintShown(false)}>
                <span className="white-icon">?</span>
            </div>
            {isHintShown && <div className="green-hint-message">
                <p>{hint}</p>
                <p><i>{additionalHint}</i></p>
            </div>}
        </div>
    )
};

export default TitleHintMolecule;