import { useState, useMemo } from 'react';
import { FaTimes } from 'react-icons/fa';
import './SearchCard.css';

function SearchCard({ onSearch, isOpen, onClose }) {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [showDateTimeModal, setShowDateTimeModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [activeTab, setActiveTab] = useState('departure');

  const handleSearch = () => {
    if (from && to) {
      onSearch({ from, to, date: selectedDate });
    }
  };

  // Generate date/time options for the next 7 days
  const dateTimeOptions = useMemo(() => {
    const options = [];
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    // Generate options for today and next 6 days
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      // For today, start from current time rounded to next 15 minutes
      // For future days, show times every hour from 6 AM to 9 PM
      if (i === 0) {
        // Today: show times every 15 minutes from now until 9 PM
        const currentMinute = Math.ceil(now.getMinutes() / 15) * 15;
        let hour = now.getHours();
        let minute = currentMinute >= 60 ? 0 : currentMinute;
        if (currentMinute >= 60) hour++;
        
        while (hour < 22) {
          const dateTime = new Date(date);
          dateTime.setHours(hour, minute, 0, 0);
          
          options.push({
            dateTime,
            label: 'Today',
            time: dateTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }).replace(':', ' '),
            isToday: true
          });
          
          minute += 15;
          if (minute >= 60) {
            minute = 0;
            hour++;
          }
        }
      } else {
        // Future days: show times every hour from 6 AM to 9 PM
        for (let hour = 6; hour < 22; hour++) {
          const dateTime = new Date(date);
          dateTime.setHours(hour, 0, 0, 0);
          
          options.push({
            dateTime,
            label: dateTime.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' }),
            time: dateTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }).replace(':', ' '),
            isToday: false
          });
        }
      }
    }
    
    return options;
  }, []);

  const handleQuickTime = (minutes) => {
    const newDate = new Date();
    newDate.setMinutes(newDate.getMinutes() + minutes);
    newDate.setSeconds(0, 0);
    setSelectedDate(newDate);
    // Update quick button active state
  };

  const handleDateTimeDone = () => {
    setShowDateTimeModal(false);
  };

  const handleDateTimeCancel = () => {
    setShowDateTimeModal(false);
  };

  const isSelected = (option) => {
    const optionTime = option.dateTime.getTime();
    const selectedTime = selectedDate.getTime();
    // Compare within 1 minute tolerance
    return Math.abs(optionTime - selectedTime) < 60000;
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
        <div className="selected-date-display">
          <div className="selected-date-time-display">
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
        <button
          className="toggle-date-btn"
          onClick={() => setShowDateTimeModal(true)}
        >
          Set Date & Time
        </button>
      </div>
      <button className="search-button" onClick={handleSearch}>
        Search
      </button>
      
      {/* Date/Time Modal Popup */}
      {showDateTimeModal && (
        <>
          <div className="date-time-modal-overlay" onClick={handleDateTimeCancel}></div>
          <div className="date-time-modal">
            <div className="date-time-modal-tabs">
              <button
                className={`date-time-tab ${activeTab === 'departure' ? 'active' : ''}`}
                onClick={() => setActiveTab('departure')}
              >
                Departure
              </button>
              <button
                className={`date-time-tab ${activeTab === 'arrive' ? 'active' : ''}`}
                onClick={() => setActiveTab('arrive')}
              >
                Arrive by
              </button>
            </div>
            <div className="date-time-modal-list">
              {dateTimeOptions.map((option, index) => (
                <button
                  key={index}
                  className={`date-time-option ${isSelected(option) ? 'selected' : ''} ${option.isToday ? 'today' : ''}`}
                  onClick={() => setSelectedDate(option.dateTime)}
                >
                  <span className="date-label">{option.label}</span>
                  <span className="time-label">{option.time}</span>
                </button>
              ))}
            </div>
            <div className="quick-time-buttons">
              <button 
                className="quick-time-btn"
                onClick={() => handleQuickTime(0)}
              >
                Now
              </button>
              <button 
                className="quick-time-btn"
                onClick={() => handleQuickTime(15)}
              >
                In 15 min
              </button>
              <button 
                className="quick-time-btn"
                onClick={() => handleQuickTime(60)}
              >
                In 1 h
              </button>
            </div>
            <div className="date-time-modal-actions">
              <button className="date-time-cancel-btn" onClick={handleDateTimeCancel}>
                Cancel
              </button>
              <button className="date-time-done-btn" onClick={handleDateTimeDone}>
                Done
              </button>
            </div>
          </div>
        </>
      )}
      </div>
      <button className="search-button" onClick={handleSearch}>
        Search
      </button>
    </div>
  );
}

export default SearchCard;

