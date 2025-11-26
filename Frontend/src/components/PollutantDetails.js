import './PollutantDetails.css';

function PollutantDetails() {
  const pollutants = [
    { name: 'PM2.5', source: 'Vehicle exhaust, industrial emissions', effect: 'Respiratory issues, heart disease' },
    { name: 'CO', source: 'Incomplete combustion', effect: 'Reduces oxygen delivery to organs' },
    { name: 'NO2', source: 'Traffic, power plants', effect: 'Inflames airways, worsens asthma' },
  ];

  return (
    <div className="pollutant-details">
      <h3>Pollutant Details</h3>
      <ul>
        {pollutants.map((p) => (
          <li key={p.name}>
            <strong>{p.name}</strong><br />
            Source: {p.source}<br />
            Health Effect: {p.effect}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PollutantDetails;

