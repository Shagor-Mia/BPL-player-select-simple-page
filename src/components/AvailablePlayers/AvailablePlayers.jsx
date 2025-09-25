import React, { use } from "react";

import PlayerCard from "../PlayerCard/PlayerCard";

const AvailablePlayers = ({
  avlPlayers,
  setBalance,
  balance,
  setSelectedPlayers,
  selectedPlayers,
}) => {
  const players = use(avlPlayers);

  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="h-[800px] overflow-y-auto pr-2 grid grid-cols-1  md:grid-cols-3 gap-4 mb-100">
        {players.map((player) => (
          <PlayerCard
            setBalance={setBalance}
            balance={balance}
            player={player}
            setSelectedPlayers={setSelectedPlayers}
            selectedPlayers={selectedPlayers}
          />
        ))}
      </div>
    </div>
  );
};

export default AvailablePlayers;
