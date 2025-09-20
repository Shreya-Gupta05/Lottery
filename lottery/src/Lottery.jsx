
import { useState } from "react";
import {genTicket,sum} from "./helper";
import Ticket from "./Ticket";

export default function Lottery({n=3,Winsum=15}){

let [ticket,setTicket]=useState(genTicket(null));
let [hasPlayed, setHasPlayed] = useState(false);
let isWinning=sum(ticket)===Winsum;

let buyTicket=()=>{
    setTicket(genTicket(n));
    setHasPlayed(true);
};
return(
    <div className="lottery">
        <h1 className="lottery-title">Lottery Game</h1>
        
        <Ticket ticket={ticket} />
        <button className="buy-btn" onClick={buyTicket}>Buy New Ticket </button>

        {hasPlayed &&
        (<h2 className={isWinning ? "win-message" : "lose-message"}>
            {isWinning? "Congrats ,You Won":"Try Again!"}</h2>
        )}
    </div>

);

}