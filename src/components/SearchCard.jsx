import { useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './SearchCard.css';

function SearchCard({ onSearch, isOpen, onClose }) {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [showDateTime, setShowDateTime] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleSearch = () => {
    if (from && to) {
      onSearch({ from, to, date: selectedDate });
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className={`search-card ${isOpen ? 'open' : ''}`}>
      <div className="search-card-header">
        <h2 className="search-card-title">Plan Your Trip</h2>
        <button className="close-button" onClick={onClose}>
          <FaTimes />
        </button>
      </div>
      <div className="search-fields">
        <div className="search-field">
          <label>From</label>
          <input
            type="text"
            placeholder="Current Location / Departure"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            autoFocus
          />
        </div>
        <div className="search-field">
          <label>To</label>
          <input
            type="text"
            placeholder="Destination"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </div>
        {showDateTime && (
          <div className="date-time-container">
            <div className="date-time-header">
              <h3 className="date-time-title">Select Date & Time</h3>
              <div className="selected-date-time">
                {selectedDate.toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric', 
                  year: 'numeric' 
                })} at {selectedDate.toLocaleTimeString('en-US', { 
                  hour: 'numeric', 
                  minute: '2-digit',
                  hour12: true 
                })}
              </div>
            </div>
            <DatePicker
              selected={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              showTimeSelect
              timeIntervals={30}
              timeCaption="Time"
              dateFormat="MMM d, yyyy h:mm aa"
              inline
              className="inline-date-picker"
            />
          </div>
        )}
        <button
          className="toggle-date-btn"
          onClick={() => setShowDateTime(!showDateTime)}
        >
          {showDateTime ? 'Hide' : 'Set Date & Time'}
        </button>
      </div>
      <button className="search-button" onClick={handleSearch}>
        Search
      </button>
    </div>
  );
}

export default SearchCard;

