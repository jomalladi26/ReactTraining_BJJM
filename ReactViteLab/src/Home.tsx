import { Link } from "react-router-dom";
import { ShowingTimes } from "./ShowingTimes";

export function Home(){
    return(
        <div>
            <nav>
            <ul>
            <Link to="/">Home</Link> &nbsp;
            <Link to="/films/:filmId">Film Details</Link> &nbsp;
            <Link to="/pick-seats/:showingId">Pick Seats</Link> &nbsp;
            <Link to="/checkout">Checkout</Link> &nbsp;
            <Link to="/tickets">Tickets</Link>&nbsp;
            <ShowingTimes/>
            </ul>
            </nav>
        </div>
    )
}