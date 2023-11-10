import { useNavigate } from "react-router-dom";

const SuccessPage = () => {
  const navigate = useNavigate();

  const goBack = () => {
    navigate("/");
  };

  return (
    <div>
      <h1>Successfully submitted CV data to backend!</h1>
      <button onClick={goBack}>back</button>
    </div>
   
  )
}

export default SuccessPage;