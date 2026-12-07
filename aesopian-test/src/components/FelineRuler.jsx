import "../FelineRuler.css";

export function FelineRuler({ name, title, house, sigil, isGreatHouse }) {
  const cardClassName = isGreatHouse
    ? "feline-ruler feline-ruler--featured"
    : "feline-ruler";

  return (
    <div className={cardClassName}>
      {isGreatHouse && (
        <div className="badge-wrapper-great-house">
          <span>Great House</span>
        </div>
      )}
      <h3>{name}</h3>
      <p>{title}</p>
      <p>{house}</p>
      <p>{sigil}</p>
    </div>
  );
}