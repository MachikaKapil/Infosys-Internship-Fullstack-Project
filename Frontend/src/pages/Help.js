// function Help() {
//   return <h2>Help Page</h2>;
// }
// export default Help;

import { useNavigate } from 'react-router-dom';

function Help() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <h2>Help Page</h2>
      <button onClick={() => navigate('/')}>Go to Home</button>
    </div>
  );
}

export default Help;