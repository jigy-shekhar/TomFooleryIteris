# Iteris - Transport Command Center

A modern, responsive React application for transit management with an immersive live transit map interface.

## Features

- **Interactive Live Transit Map**: High-resolution map displaying real-time movement of trains and transit options with fluid animations
- **Smart Search Card**: Floating search interface with From/To fields and optional date/time picker
- **Utility Navigation Bar**: Quick access to Trips, Alerts, and Profile settings
- **Responsive Design**: Optimized for both mobile and desktop interfaces
- **Real-time Updates**: Animated transit markers showing live movement

## Getting Started

### Prerequisites

- Node.js (v20.17.0 or higher recommended)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── TransitMap.jsx      # Interactive map component with animated markers
│   ├── SearchCard.jsx      # Search interface with From/To and date picker
│   └── BottomBar.jsx       # Navigation utility bar
├── App.jsx                 # Main application component
└── index.css               # Global styles
```

## Technologies Used

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **React Leaflet** - Map integration
- **Leaflet** - Map library
- **React Icons** - Icon library
- **React DatePicker** - Date/time selection

## Features in Detail

### Transport Command Center
The homepage features a full-screen interactive map that serves as the central hub for transit information. The map displays animated transit markers that move in real-time, providing an immediate sense of the network's activity.

### Search Card
A floating search interface positioned in the lower third of the screen with:
- **From Field**: Current location or departure point
- **To Field**: Destination
- **Date/Time Picker**: Optional scheduling (hidden by default, revealed on tap)

### Bottom Utility Bar
A semi-transparent navigation bar with three key functions:
- **Trips**: Access saved routes and booked tickets
- **Alerts**: Service announcements and disruptions (glows when active)
- **Profile**: User settings and preferences

## Customization

- Update transit positions in `TransitMap.jsx`
- Modify primary color scheme in CSS variables (`--primary-color`)
- Adjust alert status in `App.jsx` (`hasAlerts` state)

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)
