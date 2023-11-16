import { useNavigate } from "react-router-dom";
import H1TitleAtom from "../components/Atoms/H1TitleAtom";

const SuccessPage = () => {
  const navigate = useNavigate();

  const goBack = () => {
    navigate("/");
  };

  return (
    <div>
      <H1TitleAtom text="Successfully submitted CV data to backend!" />
      <button onClick={goBack}>back</button>
    </div>

  )
}

export default SuccessPage;