import { useState } from "react";

export function WarCouncilDemo() {
  const [council, setCouncil] = useState([
    "Legatus Bellatorvirya",
    "Senator Filiavyaghra",
    "High King Aurendra",
  ]);

  return (
    <div>
      <h2>War Council</h2>
      <ul>
        {council.map((member) => (
            <li key={member}>{member}</li>
        ))}
      </ul>
      <button
      onClick={() => {
        setCouncil([
            ...council,
            "Admiral Kassira of the Azure Straits",
        ]);
        }}
        >
            Add Admiral
        </button>
        <button
        onClick={() => {
        setCouncil(council.filter((member) => member !== "High King Aurendra"));
        }}
        >
            Remove Aurendra
        </button>
    </div>
  );
}