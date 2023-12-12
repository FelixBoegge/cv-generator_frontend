import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "../../styles/DatePicker.css";


const StartEndDatePicker = (props) => {

  const [startDate, setStartDate] = useState(props.selectedStartDate);
  const [endDate, setEndDate] = useState(props.selectedEndDate);
  const [isOngoing, setIsOngoing] = useState(props.isOngoing);

  
  const handleStartDateChange = (date) => {
    setStartDate(date);
    props.callbackStartDateChange(date);
  };

  const handleEndDateChange = (date) => {
    setEndDate(date);
    props.callbackEndDateChange(date);
  };

  const handleOngoingChange = () => {
    setIsOngoing(!isOngoing);
    props.callbackOngoingChange();
  };

  
  return (
    <div className="row-datepicker">

      <div className="col-datepicker start-date">
        <label className="datepicker-label">Start date</label>
        <DatePicker
          className="datepicker-inputfield"
          selectsStart
          selected={props.selectedStartDate}
          onChange={handleStartDateChange}
          startDate={startDate}
          endDate={endDate}
          dateFormat="MM/yyyy"
          maxDate={endDate ? endDate : new Date()}
          showMonthYearPicker
        />
        {props.errorMessageStartDate &&  <p className="error-message">{props.errorMessageStartDate}</p>}
      </div>

      <div className="col-datepicker end-date">
        <label className="datepicker-label">End date</label>
        <DatePicker
          className="datepicker-inputfield"
          selectsEnd
          selected={props.selectedEndDate}
          onChange={handleEndDateChange}
          startDate={startDate}
          endDate={endDate}
          dateFormat="MM/yyyy"
          minDate={startDate}
          maxDate={new Date()}
          showMonthYearPicker
          /* disabled={isOngoing} */
        />

        {/* <input
          type="checkbox"
          checked={isOngoing}
          onChange={handleOngoingChange}
        />
        <label className="datepicker-label">ongoing</label> */}

        {props.errorMessageEndDate &&  <p className="error-message">{props.errorMessageEndDate}</p>}
      </div>

    </div>
  );
};

export default StartEndDatePicker;