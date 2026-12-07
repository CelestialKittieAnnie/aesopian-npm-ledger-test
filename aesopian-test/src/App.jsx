import { useState, useEffect } from "react";
import { ProfileCard } from "./components/ProfileCard";
import { DynastyCard } from "./components/DynastyCard";
import { FelineRuler } from "./components/FelineRuler";
import { CardGrid } from "./components/CardGrid";
import { FelineRulerStateDemo } from "./components/FelineRulerStateDemo";
import { WarCouncilDemo } from "./components/WarCouncilDemo";
import FeedbackDashboard from './components/FeedbackDashboard';
import DraftingDashboard from './components/DraftingDashboard';
import './App.css'

const profiles = [
  {
    name: "Imperatrix Nyra Clawborne",
    role: "Feline Empire Strategos",
    isFeatured: true,
    id: "fel-nyra-01"
  },
  {
    name: "High Seer Klimo",
    role: "Oracle of the Serpent Ascendancy",
    isFeatured: false,
    id: "fel-klimo-01"
  },
  {
    name: "Seribikle",
    role: "Commander of the Iron Yoke",
    isFeatured: true,
    id: "fel-seribikle-01"
  }
];

const houses = [
  {
    id: "house_aurendra",
    name: "House Aurendra",
    faction: "The Feline Empire",
    seat: "Viyat-Caelus (Gold Tier summit, Calderia)",
    sigil: "An extended golden dewclaw on a deep crimson field",
    isGreatHouse: true,
    reputation:
      "The supreme ruling bloodline of Calderia, holding an absolute legal monopoly over the 'Lineage of the Dewclaw' salute and maintaining a tight hydraulic grip over the Biso-Kotuwa water valve towers.",
  },
  {
    id: "house_nightwhisker",
    name: "House Nightwhisker",
    faction: "The Feline Empire",
    seat: "Lower Viyat-Caelus Warrens",
    sigil: "Twin silver whiskers crossing over a black lantern",
    isGreatHouse: false,
    reputation:
      "Masters of the city’s shadow-levies and informant guilds, rumored to set fires and sell the buckets.",
  },
  {
    id: "house_riverclasp",
    name: "House Riverclasp",
    faction: "The Feline Empire",
    seat: "Harbor-Barbican of Calderia",
    sigil: "A paw gripping a chain of river-locks on azure",
    isGreatHouse: true,
    reputation:
      "Old-money lock-wardens who tax every barge that dares touch Calderian waters.",
  },
  {
    id: "house_embermane",
    name: "House Embermane",
    faction: "The Feline Empire",
    seat: "The Kiln-District Terraces",
    sigil: "A smoldering mane encircling a cracked anvil",
    isGreatHouse: false,
    reputation:
      "Industrial magnates controlling foundries and war-forge contracts, loud in council but quiet on the battlefield.",
  },
  {
    id: "house_saffronveil",
    name: "House Saffronveil",
    faction: "The Feline Empire",
    seat: "Spice-Arcades of Old Calderia",
    sigil: "A veiled paw scattering golden petals",
    isGreatHouse: false,
    reputation:
      "Merchant diplomats who trade secrets as easily as spices, mediating disputes for a hidden fee.",
  },
];

const felineRulers = [ 
  { id: "ruler_aurendra", 
    name: "High King Aurendra", 
    title: "High King of Viyat-Caelus", 
    house: "House Aurendra", 
    sigil: "An extended golden dewclaw on a deep crimson field", 
    isGreatHouse: true, 
  }, 
  { id: "ruler_vyaghrakanta", 
    name: "Senator Filiavyaghra", 
    title: "High Senator of the Disava Borders", 
    house: "House Vyaghra-Kanta", 
    sigil: "A snarling tiger over terraced spice-dredges on amber", 
    isGreatHouse: true, 
  }, 
  { id: "ruler_cassimara", 
    name: "Legatus Bellatorvirya", 
    title: "Supreme Legate of the Crimson Legions", 
    house: "House Cassimāra", 
    sigil: "A broadsword crossing a crimson lamellar plate on dark slate", 
    isGreatHouse: false, 
  }, 
];

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Imperial Favor Counter: {count}</p>
      <button onClick={() => setCount(prev => prev + 1)}>
        Gain Imperial Favor
      </button>
    </div>
  );
}

function IronYokeBanner() {
  return (
    <h2>The Iron Yoke - No Gods, No Crests, Only Precedent.</h2>
  );
}

function WarStatus() {
  return (
    <p>War Status: Cold brinkmanship with the Serpent Ascendancy.</p>
  );
}

function AesopianBookList({ query = "cat empire" }) {
  const [books, setBooks] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchBooks() {
      try {
        const response = await fetch(
          `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`
        );

        // make HTTP errors behave like network errors
        if (!response.ok) {
          throw new Error(`Server responded with status ${response.status}`);
        }

        const json = await response.json();
        setBooks(Array.isArray(json.docs) ? json.docs : []);
      } catch (error) {
        console.error("Error fetching books:", error);
        setError("The caravans were ambushed on the road to the Archives.");
        // we reached “finished, but failed”, so no books
        setBooks([]);
      } finally {
        setLoading(false);
      }
    }

      fetchBooks();
  }, [query]);

  return (
    <div className="aesopian-archives">
      <h1>Aesopian Archives</h1>

      {/* 1) loading */}
      {loading && (
        <p className="status-loading">
          The caravans are en route from the Aesopian Archives...
        </p>
      )}

      {/* 2) error */}
      {!loading && error && (
        <p className="status-error">
          {error}
        </p>
      )}

      {/* 3) empty */}
      {!loading && !error && books && books.length === 0 && (
        <p className="status-empty">
          No tomes were found in the Aesopian Records.
        </p>
      )}

      {/* 4) success */}
      {!loading && !error && books && books.length > 0 && (
        <>
          <p>Total books: {books.length}</p>
          <ul>
            {books.map((book) => (
              <li key={book.key}>
                {book.title}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function App() {
  const [count, setCount] = useState(0)
  const [liveQuery, setLiveQuery] = useState('Serpent Ascendancy');
  const [submittedQuery, setSubmittedQuery] = useState('Serpent Ascendancy');

  return (
    <>
      <section id="center">
        <div className="hero">
        </div>
        <div>
          <h2>War Status: Cold brinkmanship with the Serpent Ascendancy</h2>
          <IronYokeBanner />
          <WarStatus />
          <FelineRulerStateDemo />
          <WarCouncilDemo />
          <FeedbackDashboard />
          <DraftingDashboard />
          <div>
            <label>
              Search faction:{' '}
              <input
                type="text"
                value={liveQuery}
                onChange={(event) => setLiveQuery(event.target.value)}
              />
            </label>
            <button
              type="button"
              onClick={() => setSubmittedQuery(liveQuery)}
            >
              Search
            </button>
          </div>

<AesopianBookList query={submittedQuery} />
            <div>
              <h1>Dynastic Houses of Calderia</h1>
              <p>Total houses: {houses.length}</p>
            </div>
          <CardGrid>
            {profiles.map((profile) => (
              <ProfileCard
              key={profile.id}
              isFeatured={profile.isFeatured}
              name={profile.name}
              role={profile.role}
              />
              ))}
          </CardGrid>
          <CardGrid>
            {felineRulers.map((felineRuler) => (
              <FelineRuler
              key={felineRuler.id}
              isFeatured={felineRuler.isFeatured}
              name={felineRuler.name}
              role={felineRuler.role}
              title={felineRuler.title}
              />
              ))}
          </CardGrid>
          <CardGrid>
            {houses.map((house) => (
              <DynastyCard
              key={house.id}
              name={house.name}
              role={house.role}
              faction={house.faction}
              seat={house.seat}
              sigil={house.sigil}
              isGreatHouse={house.isGreatHouse}
              reputation={house.reputation}
              />
              ))
            }
          </CardGrid>
          <Counter />
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
