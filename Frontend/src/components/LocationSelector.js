// import './LocationSelector.css';

// function LocationSelector({ onSelect }) {
//   const locations = ["Hyderabad", "Warangal", "Mumbai", "Delhi",
//   "Bangalore", "Chennai", "Kolkata", "Pune",
//   "Ahmedabad", "Surat", "Jaipur", "Lucknow",
//   "Nagpur", "Visakhapatnam", "Bhopal", "Coimbatore"];

//   return (
//     <div className="location-selector">
//       <h3>Select Location</h3>
//       <select onChange={(e) => onSelect(e.target.value)}>
//         {locations.map((loc) => (
//           <option key={loc} value={loc}>{loc}</option>
//         ))}
//       </select>
//     </div>
//   );
// }

// export default LocationSelector;


// src/components/LocationSelector.js

import './LocationSelector.css';

const LOCATIONS = [
  "Hyderabad", "Warangal", "Mumbai", "Delhi",
  "Bangalore", "Chennai", "Kolkata", "Pune",
  "Ahmedabad", "Surat", "Jaipur", "Lucknow",
  "Nagpur", "Visakhapatnam", "Bhopal", "Coimbatore"
];

export default function LocationSelector({ selectedCity = "Hyderabad", onSelect }) {
  return (
    <div className="location-selector">
      <h3>Select Location</h3>
      <select value={selectedCity} onChange={(e) => onSelect(e.target.value)}>
        {LOCATIONS.map((loc) => (
          <option key={loc} value={loc}>{loc}</option>
        ))}
      </select>
    </div>
  );
}