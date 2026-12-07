function DraftableHeros({ submissions }) {
  return (
    <section>
      <h2>Drafted heroes</h2>
      <p>Total drafted heroes: {submissions.length}</p>

      {submissions.length === 0 ? (
        <p>No heroes have been drafted yet.</p>
      ) : (
        <ul>
          {submissions.map(hero => (
            <li
              key={`${hero.name}-${hero.faction}-${hero.role}-${hero.level}`}
            >
              <strong>{hero.name}</strong> — Level {hero.level} {hero.role} of the {hero.faction}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default DraftableHeros;