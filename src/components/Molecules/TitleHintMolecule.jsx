import React from "react";
import { useState } from "react";

import H2TitleAtom from "../Atoms/H2TitleAtom";

/**
 * TitleHintMolecule
 *
 * The TitleHintMolecule displays a title along with a hint message.
 * It provides additional information to users by showing hints upon hovering over a question mark icon.
 *
 * @component
 * @param {Object} props - The properties of the component.
 * @param {string} props.title - The title to be displayed.
 * @param {string} props.hint - The main hint message.
 * @param {string} props.additionalHint - Additional hint message, displayed in italics.
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * This component utilizes the {@link H2TitleAtom} component for rendering the main title.
 * The hint message is displayed in a green box with a question mark icon.
 * The additional hint, if provided, is displayed in italics below the main hint.
 * The hints are shown when the user hovers over the question mark icon and hidden on mouse leave.
 * It uses local state (isHintShown) to manage the visibility of the hint messages.
 *
 * @see {@link H2TitleAtom}
 */

const TitleHintMolecule = ({ title, hint, additionalHint, specialcharactersHint }) => {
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
