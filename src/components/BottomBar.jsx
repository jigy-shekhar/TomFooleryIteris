import { FaSearch, FaSuitcase, FaBookmark, FaUser, FaChevronUp } from 'react-icons/fa';
import './BottomBar.css';

function BottomBar({ isExpanded, onToggle, onSearchClick, onPageChange, hasAlerts = false }) {
  return (
    <div className={`bottom-bar ${isExpanded ? 'expanded' : ''}`}>
      <div className="swipe-handle" onClick={onToggle}>
        <div className="swipe-line"></div>
        {!isExpanded && (
          <div className="swipe-hint">
            <span className="swipe-text">Swipe up</span>
            <FaChevronUp className="swipe-arrow" />
          </div>
        )}
      </div>
      <div className="bar-content">
        <button className="bar-button" onClick={onSearchClick}>
          <FaSearch className="bar-icon" />
          <span>Search</span>
        </button>
        <button className="bar-button" onClick={() => onPageChange('trips')}>
          <FaSuitcase className="bar-icon" />
          <span>Trips</span>
        </button>
        <button className="bar-button" onClick={() => onPageChange('saved')}>
          <FaBookmark className="bar-icon" />
          <span>Saved</span>
        </button>
        <button className="bar-button" onClick={() => onPageChange('profile')}>
          <FaUser className="bar-icon" />
          <span>Profile</span>
        </button>
      </div>
    </div>
  );
}

export default BottomBar;

