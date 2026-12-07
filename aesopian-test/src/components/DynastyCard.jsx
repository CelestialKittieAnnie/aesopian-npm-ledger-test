import "../DynastyCard.css";

export function DynastyCard({ name, faction, seat, sigil, isGreatHouse, reputation }) {
  const cardClassName = isGreatHouse
    ? "dynasty-card dynasty-card--featured"
    : "dynasty-card";

  return (
    <div className={cardClassName}>
      {isGreatHouse && (
        <div className="badge-wrapper-great-house">
          <span>Great House</span>
        </div>
      )}
      <h3>{name}</h3>
      <p>{faction}</p>
      <p>{seat}</p>
      <p>{sigil}</p>
      <p>{reputation}</p>
    </div>
  );
}