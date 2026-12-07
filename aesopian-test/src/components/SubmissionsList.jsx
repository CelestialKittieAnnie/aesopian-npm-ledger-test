function SubmissionsList({ submissions }) {
  return (
    <section>
      <h2>Envoy reports</h2>
      <p>Total envoy reports: {submissions.length}</p>
    </section>
  );
}

export default SubmissionsList;