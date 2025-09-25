import React, { useState } from "react";
import Icon from "../../assets/user-1.png";
import flag from "../../assets/report-1.png";
import { toast } from "react-toastify";
const PlayerCard = ({
  player,
  setBalance,
  balance,
  setSelectedPlayers,
  selectedPlayers,
}) => {
  const [isSelected, setSelected] = useState(false);

  const handleSelected = (player) => {
    const playerPrice = player.basePrice;

    if (balance < playerPrice) {
      toast("you have not enough coin");
      return;
    }
    if (selectedPlayers.length === 6) {
      toast(`you cant add more than 6 players`);
      return;
    }

    setSelected(true);
    setBalance(balance - playerPrice);
    setSelectedPlayers([...selectedPlayers, player]);
    toast("player selected");
  };

  return (
    <div key={player.id} className="card bg-base-100 w-96 shadow-sm p-2 mt-4">
      <figure>
        <img
          className="w-full h-[300px] object-cover"
          src={player.image}
          alt="Shoes"
        />
      </figure>
      <div className="pt-4">
        <div className=" flex items-center gap-2">
          <img src={Icon} alt="" />{" "}
          <span className="text-2xl font-semibold">{player.name}</span>
        </div>
        <div className="flex justify-between items-center mt-4">
          <div className="flex items-center gap-2 ">
            <img src={flag} alt="" />
            <span>{player.country}</span>
          </div>
          <button className="btn text-xl font-normal">{player.role}</button>
        </div>
        <div className="border-b-1 border-gray-200 py-2"></div>
        <div className="mt-2">
          <span className="font-bold text-xl">Rating: {player.ratings}</span>
        </div>
        <div className="flex justify-between mt-4">
          <span className="text-xl font-bold">{player.battingStyle}</span>
          <span className="text-xl">{player.bowlingStyle}</span>
        </div>
        <div className="card-actions mt-4 flex justify-between items-center">
          <span className="text-xl font-bold">Price: ${player.basePrice}</span>
          <button
            disabled={isSelected}
            onClick={() => {
              handleSelected(player);
            }}
            className="btn text-xl font-normal"
          >
            {isSelected ? "selected" : "Choose Player"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
