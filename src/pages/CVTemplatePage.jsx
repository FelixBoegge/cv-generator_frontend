import React from "react";
import CVFormComponent from "../components/CVFormComponent";
import "../components/Atoms/H1TitleAtom";
import "../styles/style.css";
import H1TitleAtom from "../components/Atoms/H1TitleAtom";

const CVTemplatePage = () => {
  return (
    <main>
      <div className="container col-xl-10 col-xxl-8 px-4 py-5">
        <H1TitleAtom text="FDM CV Generator" />
        <CVFormComponent />
      </div>
    </main>
  );
};

export default CVTemplatePage;
