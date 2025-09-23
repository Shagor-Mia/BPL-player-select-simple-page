import { Suspense, useState } from "react";
import "./App.css";

import AvailablePlayers from "./components/availablePlayers/availablePlayers";
import Navbar from "./components/Navbar/Navbar";
import SelectedPlayers from "./components/SelectedPlayers/SelectedPlayers";

const availablePlayers = async () => {
  const res = await fetch("./player.json");
  return res.json();
};
const avlPlayers = availablePlayers();
function App() {
  const [toggle, setToggle] = useState(true);
  const [balance, setBalance] = useState(600000);
  return (
    <>
      <Navbar balance={balance} />
      <div className="flex justify-between items-center py-5 max-w-[1200px] mx-auto">
        <h1 className="font-bold text-2xl">Available Players</h1>
        <div className="font-bold">
          <button
            onClick={() => setToggle(true)}
            className={`py-2 px-4 border-1 border-r-0 rounded-l-xl border-gray-400 ${
              toggle === true ? "bg-amber-300" : ""
            }`}
          >
            Available
          </button>
          <button
            onClick={() => setToggle(false)}
            className={`py-2 px-4 border-1 border-l-0 rounded-r-xl border-gray-400 ${
              toggle === false ? "bg-amber-300" : ""
            }`}
          >
            Selected<span>(0)</span>
          </button>
        </div>
      </div>
      {toggle === true ? (
        <Suspense
          fallback={<span className="loading loading-dots loading-xl"></span>}
        >
          <AvailablePlayers
            setBalance={setBalance}
            balance={balance}
            avlPlayers={avlPlayers}
          />
        </Suspense>
      ) : (
        <SelectedPlayers />
      )}
    </>
  );
}

export default App;
