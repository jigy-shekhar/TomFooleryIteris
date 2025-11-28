import { useState, useEffect, useRef } from 'react';
import TransitMap from './components/TransitMap';
import SearchCard from './components/SearchCard';
import BottomBar from './components/BottomBar';
import ProfilePage from './components/ProfilePage';
import './App.css';

function App() {
  const [hasAlerts] = useState(true); // Set to true to show alert glow
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBottomBarExpanded, setIsBottomBarExpanded] = useState(false);
  const [currentPage, setCurrentPage] = useState('home'); // home, trips, saved, profile
  const touchStartY = useRef(0);
  const touchEndY = useRef(0);
  const appRef = useRef(null);

  const handleSearch = (searchData) => {
    console.log('Search initiated:', searchData);
    // Navigate to results page or handle search
    setIsSearchOpen(false); // Close search after searching
    setIsBottomBarExpanded(false); // Close bottom bar after searching
  };

  const handleToggleBottomBar = () => {
    setIsBottomBarExpanded(!isBottomBarExpanded);
  };

  const handleSearchClick = () => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setIsSearchOpen(false);
    } else {
      setIsSearchOpen(true);
    }
    setIsBottomBarExpanded(false);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setIsBottomBarExpanded(false);
    setIsSearchOpen(false);
  };

  useEffect(() => {
    const handleTouchStart = (e) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      touchEndY.current = e.touches[0].clientY;
    };

    const handleTouchEnd = () => {
      const touchDiff = touchStartY.current - touchEndY.current;
      const screenHeight = window.innerHeight;
      const startYPercent = (touchStartY.current / screenHeight) * 100;
      
      // If swiping up from bottom 20% of screen with sufficient distance
      if (startYPercent > 80 && touchDiff > 50 && !isBottomBarExpanded && !isSearchOpen) {
        setIsBottomBarExpanded(true);
      }
      
      // If swiping down and bottom bar is expanded
      if (touchDiff < -50 && isBottomBarExpanded && !isSearchOpen) {
        setIsBottomBarExpanded(false);
      }
    };

    const handleWheel = (e) => {
      const appElement = appRef.current;
      if (!appElement) return;
      
      const scrollTop = appElement.scrollTop;
      const scrollHeight = appElement.scrollHeight;
      const clientHeight = appElement.clientHeight;
      const isAtBottom = scrollHeight - scrollTop - clientHeight < 10;
      
      // If scrolling up from bottom, expand bottom bar
      if (isAtBottom && e.deltaY < 0 && !isBottomBarExpanded && !isSearchOpen) {
        setIsBottomBarExpanded(true);
      }
    };

    const appElement = appRef.current;
    if (appElement) {
      appElement.addEventListener('touchstart', handleTouchStart, { passive: true });
      appElement.addEventListener('touchmove', handleTouchMove, { passive: true });
      appElement.addEventListener('touchend', handleTouchEnd, { passive: true });
      appElement.addEventListener('wheel', handleWheel, { passive: true });
      
      return () => {
        appElement.removeEventListener('touchstart', handleTouchStart);
        appElement.removeEventListener('touchmove', handleTouchMove);
        appElement.removeEventListener('touchend', handleTouchEnd);
        appElement.removeEventListener('wheel', handleWheel);
      };
    }
  }, [isBottomBarExpanded, isSearchOpen]);

  const handleCloseSearch = () => {
    setIsSearchOpen(false);
  };

  return (
    <div className="phone-frame-container">
      <div className="phone-frame">
        <div className="phone-notch"></div>
        <div className="phone-status-bar">
          <div className="status-left">
            <span className="time">9:41</span>
          </div>
          <div className="status-right">
            <span className="signal">●●●●●</span>
            <span className="wifi">📶</span>
            <span className="battery">🔋</span>
          </div>
        </div>
        <div className="app" ref={appRef}>
          <div className="header">
            <div className="logo-container">
              <div className="logo">Iteris</div>
              <div className="app-name">Transport Command Center</div>
            </div>
          </div>
          <div className="map-wrapper">
            <TransitMap />
          </div>
          
          {currentPage === 'profile' && <ProfilePage />}

          <SearchCard 
            onSearch={handleSearch} 
            isOpen={isSearchOpen}
            onClose={handleCloseSearch}
          />
          <BottomBar 
            hasAlerts={hasAlerts}
            isExpanded={isBottomBarExpanded}
            onToggle={handleToggleBottomBar}
            onSearchClick={handleSearchClick}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
      </div>
  );
}

export default App;
