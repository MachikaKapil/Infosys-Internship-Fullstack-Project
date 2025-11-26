import './UserFeedbackForm.css';
import { useState } from 'react';

function UserFeedbackForm() {
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Feedback submitted: ${feedback}`);
    setFeedback('');
  };

  return (
    <div className="user-feedback-form">
      <h3>Report Air Quality Issue</h3>
      <form onSubmit={handleSubmit}>
        <textarea
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Describe your issue or symptoms..."
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default UserFeedbackForm;

