// function About() {
//   return <h2>About Page</h2>;
// }
// export default About;

import { useNavigate } from 'react-router-dom';

function About() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <h2>About Page</h2>
      <button onClick={() => navigate('/')}>Go to Home</button>
    </div>
  );
}

export default About;