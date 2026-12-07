const faction = "Feline Empire";
const gold = 900;
const armies = 7;
const upkeepPerArmy = 120;
const provinces = 12;
const corruption = 37;
const cats = 10;
const snakes = 4;

function FelineVsSerpent() {
  return (
    <section>
      <h1 className="realm-title">Tales from the Aesopian Realm</h1>
      <h2 className="realm-subtitle">Choose your faction to begin.</h2>
    </section>
  );
}

function AesopianFooter() {
  return (
    <footer>
      <p className="footer-text">© 1423 A.R. All factions in uneasy peace.</p>
      <img src="aesopian-seal.png" alt="Royal seal of the realm" />
    </footer>
  );
}

const jsx = (
    <p>{faction}: {provinces} provinces, {corruption} corruption</p>
);

const totalFactions = (
  <p>
    Total factions: {cats + snakes}
  </p>
)

const fullJsx = (
  <p>
    {faction}: {armies} armies costing {armies * upkeepPerArmy} (Wealth Stats: {gold > 1000 ? "Rich" : "Poor"})
  </p>
)