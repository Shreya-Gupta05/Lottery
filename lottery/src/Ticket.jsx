import TicketNum from "./TicketNum";

export default function Ticket({ticket})
{
    return(
        <div className="ticket">
        <p className="ticket-title">Ticket</p>
      <div className="ticket-numbers">
      {ticket.map((num,idx)=>(
        <TicketNum num={num} key={idx}/>
      ))}
       </div>
      </div>
    );
}