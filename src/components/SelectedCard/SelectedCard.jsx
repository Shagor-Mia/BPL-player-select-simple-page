import React from "react";

const SelectedCard = ({ players, removePlayer }) => {
  console.log(players);
  const handleRemovePlayer = () => {
    removePlayer(players);
  };
  return (
    <div className=" flex justify-between items-center border-1 border-gray-200 p-3 rounded-2xl mt-2">
      <div className="flex gap-3 items-center">
        <img
          className="h-[100px] w-[100px] object-cover rounded-xl"
          src={players.image}
          alt="image"
        />
        <div>
          <h1 className="text-xl font-bold">{players.name}</h1>
          <p className="text-xs text-gray-500">{players.battingStyle}</p>
        </div>
      </div>
      <div onClick={handleRemovePlayer}>
        <img src="https://i.ibb.co.com/ZpNKSgTM/Frame.png" alt="" />
      </div>
    </div>
  );
};

export default SelectedCard;
