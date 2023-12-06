import DatePicker from "react-datepicker";
import { parseISO } from "date-fns";
import "react-datepicker/dist/react-datepicker.css";


const DateRangePicker = ({
  startDate, endDate,
  onStartDateChange, onEndDateChange,
  errorMessageStartDate, errorMessageEndDate
}) => {


 /*  const handleStartDateChange = (date) => {
    if (onDateChange) {
      onDateChange({
        startDate: date instanceof Date ? date : (date && parseISO(date)),
        endDate
      });
    }
  };

  const handleEndDateChange = (date) => {
    if (onDateChange) {
      onDateChange({
        startDate,
        endDate: date instanceof Date ? date : (date && parseISO(date))
      });
    }
  }; */


  return (
    <div>

      <label>Start Date:</label>
      <DatePicker
        selected={startDate ? new Date(startDate) : null}
        onChange={onStartDateChange}
        selectsStart
        startDate={startDate}
        endDate={endDate}
        dateFormat="MM/yyyy"
        showMonthYearPicker
        maxDate={endDate}
      />
      {errorMessageStartDate &&  <p className="error-message">{errorMessageStartDate}</p>}

      <label>End Date:</label>
      <DatePicker
        selected={endDate ? new Date(endDate) : null}
        onChange={onEndDateChange}
        selectsEnd
        startDate={startDate}
        endDate={endDate}
        dateFormat="MM/yyyy"
        showMonthYearPicker
        minDate={startDate}
      />
      {errorMessageEndDate &&  <p className="error-message">{errorMessageEndDate}</p>}

    </div>
  );
};

export default DateRangePicker;