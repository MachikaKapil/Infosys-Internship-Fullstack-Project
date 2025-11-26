// import './App.css';
// import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';




import Tabs from './components/Tabs';
import ThemeToggle from './components/ThemeToggle';
import LocationSelector from './components/LocationSelector';
import PresentAirQuality from './components/PresentAirQuality';
import LastYearAverage from './components/LastYearAverage';
import AQIPrediction from './components/AQIPrediction';
import HealthAdvisory from './components/HealthAdvisory';
import PollutantDetails from './components/PollutantDetails';
import PastYearTrend from './components/PastYearTrend';
import PastYearTrendStatic from './components/PastYearTrendStatic';
import PredictionBreakdown from './components/PredictionBreakdown';
import AQIHistoryTable from './components/AQIHistoryTable';
import PollutionSourceMap from './components/PollutionSourceMap';
import UserFeedbackForm from './components/UserFeedbackForm';
import About from './pages/About';
import Contact from './pages/contact';
import Help from './pages/Help';

function Header() {
  const navigate = useNavigate();
  return (
    <header className="dashboard-header">
      <h1 className="dashboard-title">Air Quality Insights</h1>
      <nav className="dashboard-nav">
        <button onClick={() => navigate('/about')}>About</button>
        <button onClick={() => navigate('/contact')}>Contact Us</button>
        <button onClick={() => navigate('/help')}>Help</button>
      </nav>
    </header>
  );
}

// function Dashboard() {
//   const currentAQI = 181;

//   const tabs = {
//     'Overview': (
//       <>
//         <h2 className="section-title">Overview</h2>
//         <ThemeToggle />
//         <div className="overview-grid">
//           <LocationSelector />
//           <PresentAirQuality />
//           <LastYearAverage />
//           <AQIPrediction />
//           <HealthAdvisory aqi={currentAQI} />
//           <PollutantDetails />
//         </div>
//       </>
//     ),
//     'Trends': (
//       <>
//         <h2 className="section-title">Trends</h2>
//         <div className="trends-grid">
//           <PastYearTrend />
//           <PastYearTrendStatic />
//           <PredictionBreakdown />
//           <AQIHistoryTable />
//         </div>
//       </>
//     ),
//     'Insights': (
//       <>
//         <h2 className="section-title">Insights</h2>
//         <div className="row">
//           <PollutionSourceMap />
//         </div>
//       </>
//     ),
//     'Feedback': (
//       <>
//         <h2 className="section-title">Feedback</h2>
//         <div className="row">
//           <UserFeedbackForm />
//         </div>
//       </>
//     ),
//   };

//   return (
//     <div className="dashboard">
//       <Tabs tabs={tabs} />
//     </div>
//   );
// }

function Dashboard() {
  const [city, setCity] = useState("Hyderabad");
  const currentAQI = 181;

  const tabs = {
    Overview: (
      <>
        <h2 className="section-title">Overview</h2>
        <ThemeToggle />
        <div className="overview-grid">
          <LocationSelector selectedCity={city} onSelect={setCity} />
          <PresentAirQuality city={city} />
          <LastYearAverage city={city} />
          <AQIPrediction city={city} />
          <HealthAdvisory aqi={currentAQI} />
          <PollutantDetails city={city} />
        </div>
      </>
    ),
    Trends: (
      <>
        <h2 className="section-title">Trends</h2>
        <div className="trends-grid">
          <PastYearTrend city={city} />
          <PastYearTrendStatic />
          <PredictionBreakdown city={city} />
          <AQIHistoryTable city={city} />
        </div>
      </>
    ),
    Insights: (
      <>
        <h2 className="section-title">Insights</h2>
        <div className="row">
          <PollutionSourceMap city={city} />
        </div>
      </>
    ),
    Feedback: (
      <>
        <h2 className="section-title">Feedback</h2>
        <div className="row">
          <UserFeedbackForm />
        </div>
      </>
    ),
  };

  return (
    <div className="dashboard">
      <Tabs tabs={tabs} />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/help" element={<Help />} />
      </Routes>
    </Router>
  );
}

export default App;