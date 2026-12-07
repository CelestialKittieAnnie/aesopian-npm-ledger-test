import { useState } from 'react';
import DraftHero from './DraftHero';
import DraftableHeros from './DraftableHeros';

function DraftingDashboard() {
  const [submissions, setSubmissions] = useState([]);

  function handleAddSubmission(newSubmission) {
    setSubmissions(prevSubmissions => [
      ...prevSubmissions,
      newSubmission,
    ]);
  }

  return (
    <main>
      <h1>Hero Drafting Dashboard</h1>
      <DraftHero onAddSubmission={handleAddSubmission} />
      <DraftableHeros submissions={submissions} />
    </main>
  );
}

export default DraftingDashboard;