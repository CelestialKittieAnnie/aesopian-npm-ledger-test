import { useState } from "react";
import { FelineRuler } from "./components/FelineRuler.jsx";

const SAMPLE_RULERS = [
  {
    id: 1,
    name: "Queen Whiskeria",
    title: "Empress of the Feline Empire",
    house: "House Silvertail",
    sigil: "Silver paw on midnight blue",
    isGreatHouse: true,
  },
];

function RulerSearchForm({ searchText, onSearchTextChange, onSearch }) {
  function handleSubmit(event) {
    event.preventDefault();
    onSearch();
  }

  function handleChange(event) {
    onSearchTextChange(event.target.value);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Search:
        <input
          type="text"
          value={searchText}
          onChange={handleChange}
        />
      </label>
      <button type="submit">Search</button>
    </form>
  );
}

export function App() {
  const [searchText, setSearchText] = useState("");

  function handleSearch() {
    // no real search yet – just here so submit does something
    console.log("Search submitted for:", searchText);
  }

  return (
    <div>
      <h1>Search Feline Rulers</h1>

      <RulerSearchForm
        searchText={searchText}
        onSearchTextChange={setSearchText}
        onSearch={handleSearch}
      />

      <ul>
        {SAMPLE_RULERS.map((ruler) => (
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
    </div>
  );
}

export default App;