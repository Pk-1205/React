import { useState } from "react"

export default function LudoBord(){
    let [move,setMove]=useState({blue:0,red:0,yellow:0,green:0});
    const updateBlue = () => {
    setMove(prev => ({ ...prev, blue: prev.blue + 1 }));
  };

  const updateRed = () => {
    setMove(prev => ({ ...prev, red: prev.red + 1 }));
  };

  const updateYellow = () => {
    setMove(prev => ({ ...prev, yellow: prev.yellow + 1 }));
  };

  const updateGreen = () => {
    setMove(prev => ({ ...prev, green: prev.green + 1 }));
  };

    return(
        <div>
          <p>  This is game</p>
          <div className="bord">
            <p>Blue moves = {move.blue}</p>
            <button onClick={updateBlue} style={{ backgroundColor: "blue",color: "black" }}>+1</button>
             <p>yellow moves ={move.yellow}</p>
            <button onClick={updateYellow} style={{ backgroundColor: "yellow",color: "black" }}>+1</button>
             <p>Red moves = {move.red}</p>
            <button onClick={updateRed} style={{ backgroundColor: "red",color: "black" }}>+1</button>
             <p>Green moves = {move.green}</p>
            <button onClick={updateGreen} style={{ backgroundColor: "green",color: "black" }}>+1</button>
          </div>
        </div>
    )
}