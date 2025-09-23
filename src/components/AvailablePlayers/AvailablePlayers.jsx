import React, { use } from "react";

import PlayerCard from "../PlayerCard/PlayerCard";

const AvailablePlayers = ({ avlPlayers, setBalance, balance }) => {
  const players = use(avlPlayers);
  console.log(players);
  return (
    <div className="max-w-[1200px] mx-auto grid grid-cols-1  md:grid-cols-3 gap-4">
      {players.map((player) => (
        <PlayerCard setBalance={setBalance} balance={balance} player={player} />
      ))}
    </div>
  );
};

export default AvailablePlayers;
