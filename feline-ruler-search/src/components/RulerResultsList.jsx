import { FelineRuler } from "./FelineRuler.jsx";

export function RulerResultsList({ rulers }) {
  return (
    <ul>
      {rulers.map((ruler) => (
        <li key={ruler.id}>
          <FelineRuler
            name={ruler.name}
            title={ruler.title}
            house={ruler.house}
            sigil={ruler.sigil}
            isGreatHouse={ruler.isGreatHouse}
          />
        </li>
      ))}
    </ul>
  );
}