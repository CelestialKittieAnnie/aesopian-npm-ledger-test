import { useState } from "react";

export function FelineRulerStateDemo() {
  const [ruler, setRuler] = useState({
    name: "High King Aurendra",
    title: "High King of Viyat-Caelus",
    house: "House Aurendra",
    sigil: "An extended golden dewclaw on a deep crimson field",
  });

  return (
    <div>
      <h2>Current Ruler</h2>
      <p>{ruler.name}</p>
      <p>{ruler.title}</p>
      <button
      onClick={() => {
        setRuler({
            ...ruler,
            title: "Lord Casier of the Crimson Claw",
        });
        }}
        >
            Grant New Title
        </button>
    </div>
  );
}