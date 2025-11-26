// function Contact() {
//   return <h2>Contact Us Page</h2>;
// }
// export default Contact;

import { useNavigate } from 'react-router-dom';

function Contact() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <h2>Contact Us Page</h2>
      <button onClick={() => navigate('/')}>Go to Home</button>
    </div>
  );
}

export default Contact;