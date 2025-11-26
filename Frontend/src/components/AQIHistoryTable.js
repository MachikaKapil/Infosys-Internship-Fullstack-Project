import './AQIHistoryTable.css';

function AQIHistoryTable() {
  const history = [
    { month: 'Jan', aqi: 160 },
    { month: 'Feb', aqi: 155 },
    { month: 'Mar', aqi: 170 },
    { month: 'Apr', aqi: 150 },
  ];

  return (
    <div className="aqi-history-table">
      <h3>Monthly AQI History</h3>
      <table>
        <thead>
          <tr><th>Month</th><th>AQI</th></tr>
        </thead>
        <tbody>
          {history.map((row) => (
            <tr key={row.month}>
              <td>{row.month}</td>
              <td>{row.aqi}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AQIHistoryTable;

