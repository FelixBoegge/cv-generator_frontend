
import H2TitleAtom from "../components/Atoms/H2TitleAtom";
import CVPersonalInfoFormComponent from "../components/Forms/CVPersonalInfoFormComponent";


const CVPersonalInfoPage = () => {
  return (
    <div className="container col-xl-10 col-xxl-8 px-4 py-5">
      <div className="h-100 p-5 mb-4 bg-body rounded-3">
        <div className="hint-info">
          <H2TitleAtom text="Personal Information" />
          <div className="green-box">
            <span className="white-icon">!</span>
            <div className="hint-message">
              In the "Personal information" section, it is mandatory to complete all data *. <hr />*
              <i>
                If you choose the "Location: Poland" - only adding a photo is
                <br />
                optional for you - all other fields must be completed.
              </i>
            </div>
          </div>
        </div>

        <CVPersonalInfoFormComponent />
      </div>
    </div>
  )
}

export default CVPersonalInfoPage;