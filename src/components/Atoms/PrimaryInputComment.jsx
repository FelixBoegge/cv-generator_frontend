import { useSelector } from "react-redux";
import { selectInputRules } from "../../features/inputRulesSlice";


const PrimaryInputComment = (props) => {


  return (
    <div style={{marginBottom: "40px"}}>
      {!props.minSecondary &&  <p>
        Please add <b>{props.min}-{props.max}</b> {props.inputCategory}s.
      </p>}

      {props.minSecondary &&  <p>
        Please add <b>{props.min}-{props.max}</b> {props.inputCategory}s, each with <b>{props.minSecondary}-{props.maxSecondary}</b> {props.inputCategorySecondary}s.
      </p>}
    </div>
  )
};

export default PrimaryInputComment;