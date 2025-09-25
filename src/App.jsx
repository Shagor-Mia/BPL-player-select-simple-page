import { Suspense, useState } from "react";
import "./App.css";
import { ToastContainer } from "react-toastify";

import AvailablePlayers from "./components/availablePlayers/availablePlayers";
import Navbar from "./components/Navbar/Navbar";
import SelectedPlayers from "./components/SelectedPlayers/SelectedPlayers";
import Banner from "./components/Banner";
import Footer from "./components/Footer";

const availablePlayers = async () => {
  const res = await fetch("./player.json");
  return res.json();
};
// if you set this in  App() it will render every component call
const avlPlayers = availablePlayers();

function App() {
  const [toggle, setToggle] = useState(true);
  const [balance, setBalance] = useState(6000000);
  const [selectedPlayers, setSelectedPlayers] = useState([]);

  const removePlayer = (p) => {
    const remainPlayers = selectedPlayers.filter(
      (player) => player.id !== p.id
    );
    setSelectedPlayers(remainPlayers);
    setBalance(balance + parseInt(p.basePrice));
  };

  console.log(selectedPlayers);
  return (
    <>
      <Navbar balance={balance} />
      <Banner />
      <div className="flex justify-between items-center py-5 max-w-[1200px] mx-auto">
        <h1 className="font-bold text-2xl">
          {toggle === true
            ? "Available Players"
            : `Selected Player (${selectedPlayers.length}/6)`}
        </h1>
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
            Selected<span>({selectedPlayers.length})</span>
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
            selectedPlayers={selectedPlayers}
            setSelectedPlayers={setSelectedPlayers}
          />
        </Suspense>
      ) : (
        <SelectedPlayers
          selectedPlayers={selectedPlayers}
          removePlayer={removePlayer}
        />
      )}
      <Footer />
      <ToastContainer />
    </>
  );
}

export default App;
