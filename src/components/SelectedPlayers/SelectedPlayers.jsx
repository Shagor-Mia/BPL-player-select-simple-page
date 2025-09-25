import React from "react";
import SelectedCard from "../SelectedCard/SelectedCard";

const SelectedPlayers = ({ selectedPlayers, removePlayer }) => {
  return (
    <div className="max-w-[1200px] mx-auto ">
      <div className="h-[600px] overflow-y-auto pr-2">
        {selectedPlayers.map((players) => (
          <SelectedCard players={players} removePlayer={removePlayer} />
        ))}
      </div>
      <button className="btn mt-5 hover:bg-amber-300">Add more Players</button>
    </div>
  );
};

export default SelectedPlayers;
