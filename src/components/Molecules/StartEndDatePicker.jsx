import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "../../styles/DatePicker.css";


const StartEndDatePicker = ({
  selectedStartDate, selectedEndDate,
  callbackStartDateChange,
  callbackEndDateChange,
  errorMessageStartDate,
  errorMessageEndDate
}) => {


  const [startDate, setStartDate] = useState(selectedStartDate);
  const [endDate, setEndDate] = useState(selectedEndDate);

  console.log("start date from within date picker component: ", startDate);

  const handleStartDateChange = (date) => {
    setStartDate(date);
    callbackStartDateChange(date);
  };

  const handleEndDateChange = (date) => {
    setEndDate(date);
    callbackEndDateChange(date);
  };

  
  return (
    <div className="row-datepicker">

      <div className="col-datepicker start-date">
        <label className="datepicker-label">Start Date:</label>
        <DatePicker
          className="datepicker-inputfield"
          selectsStart
          selected={selectedStartDate}
          onChange={handleStartDateChange}
          startDate={startDate}
          endDate={endDate}
          dateFormat="MM/yyyy"
          maxDate={endDate}
          showMonthYearPicker
        />
        {errorMessageStartDate &&  <p className="error-message">{errorMessageStartDate}</p>}
      </div>

      <div className="col-datepicker end-date">
        <label className="datepicker-label">End Date:</label>
        <DatePicker
          className="datepicker-inputfield"
          selectsEnd
          selected={selectedEndDate}
          onChange={handleEndDateChange}
          startDate={startDate}
          endDate={endDate}
          dateFormat="MM/yyyy"
          minDate={startDate}
          maxDate={new Date()}
          showMonthYearPicker
        />
        {errorMessageEndDate &&  <p className="error-message">{errorMessageEndDate}</p>}
      </div>

    </div>
  );
};

export default StartEndDatePicker;