import { Suspense } from "react";
import "./App.css";

import AvailablePlayers from "./components/availablePlayers/availablePlayers";
import Navbar from "./components/Navbar/Navbar";

const availablePlayers = async () => {
  const res = await fetch("./player.json");
  return res.json();
};
function App() {
  const avlPlayers = availablePlayers();
  return (
    <>
      <Navbar />
      <Suspense
        fallback={<span className="loading loading-dots loading-xl"></span>}
      >
        <AvailablePlayers avlPlayers={avlPlayers} />
      </Suspense>
    </>
  );
}

export default App;
