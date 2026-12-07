import FeedbackForm from './FeedbackForm';
import SubmissionsList from './SubmissionsList';
import { useState } from 'react';

function FeedbackDashboard() {
  const [submissions, setSubmissions] = useState([]);

  function handleAddSubmission(newSubmission) {
    setSubmissions(prevSubmissions => [
      ...prevSubmissions,
      newSubmission,
    ]);
  }

  return (
    <main>
      <h1>Envoy Feedback Dashboard</h1>
      <FeedbackForm onAddSubmission={handleAddSubmission} />
      <SubmissionsList submissions={submissions} />
    </main>
  );
}

export default FeedbackDashboard;