import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "../../styles/DatePicker.css";

/**
 * StartEndDatePicker Component
 *
 * The StartEndDatePicker component provides a date picker interface for selecting start and end dates,
 * used for handling work experience durations in the {@link CVExperienceFormComponent}.
 *
 * @component
 * @param {Object} props - Component properties
 * @param {Date} props.selectedStartDate - The selected start date.
 * @param {Date} props.selectedEndDate - The selected end date.
 * @param {Function} props.callbackStartDateChange - Callback function for handling start date changes.
 * @param {Function} props.callbackEndDateChange - Callback function for handling end date changes.
 * @param {Function} props.callbackOngoingChange - Callback function for handling the ongoing checkbox change.
 * @param {boolean} props.isOngoing - Flag indicating whether the experience is ongoing.
 * @param {string} props.errorMessageStartDate - Error message related to the start date.
 * @param {string} props.errorMessageEndDate - Error message related to the end date.
 *
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * This component uses the react-datepicker library to create a user-friendly date selection interface.
 * It manages the start and end dates, including an option to mark the experience as ongoing.
 * The UI includes labels, date input fields, and a checkbox for ongoing experiences.
 * Error messages are displayed when there are issues with the selected dates.
 */


const StartEndDatePicker = (props) => {

  const [startDate, setStartDate] = useState(props.selectedStartDate);
  const [endDate, setEndDate] = useState(props.selectedEndDate);

  const handleStartDateChange = (date) => {
    setStartDate(date);
    props.callbackStartDateChange(date);
  };

  const handleEndDateChange = (date) => {
    setEndDate(date);
    props.callbackEndDateChange(date);
  };

  const handleOngoingChange = () => {
    props.callbackOngoingChange();
  };


  return (
    <div className="row-datepicker">

      <div className="col-datepicker start-date">
        <label>Start date</label>
        <DatePicker
          id="startDate"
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
        {props.errorMessageStartDate && <p className="error-message">{props.errorMessageStartDate}</p>}
      </div>

      <div className="col-datepicker end-date">
        <label>End date</label>
        <DatePicker
          id="endDate"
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
          disabled={props.isOngoing}
        />
        <div className="checkbox-container">
          <input
            id="ongoing"
            type="checkbox"
            checked={props.isOngoing}
            onChange={handleOngoingChange}
          />
          <label className="ongoing-label" for="ongoing">ongoing</label>
        </div>

        {props.errorMessageEndDate && <p className="error-message">{props.errorMessageEndDate}</p>}
      </div>

    </div>
  );
};

export default StartEndDatePicker;