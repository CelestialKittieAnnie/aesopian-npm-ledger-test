import "../ProfileCard.css";

export function ProfileCard({ name, role, isFeatured }) {
  const cardClassName = isFeatured
    ? "profile-card profile-card--featured"
    : "profile-card";

  return (
    <div className={cardClassName}>
      {isFeatured && (
        <div className="badge-wrapper">
          <span>Featured Ruler of the Realm</span>
        </div>
      )}
      <h3>{name}</h3>
      <p>{role}</p>
    </div>
  );
}