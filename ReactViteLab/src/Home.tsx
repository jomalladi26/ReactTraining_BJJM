import { Link } from "react-router-dom";
import { ShowingTimes } from "./ShowingTimes";

export function Home(){
     const user = [{
  "id": 1,
  "username": "admin",
  "password": "pass",
  "first": "Administrative",
  "last": "User",
  "phone": "(555) 943-2230",
  "email": "admin@daam.com",
  "imageUrl": "https://randomuser.me/api/portraits/women/70.jpg",
  "creditCard": {
    "pan": "",
    "expiryMonth": 6,
    "expiryYear": 2025
  },
  "authenticated":true,
  "adminUser": true,
  "isServer": false
}]
let auth = user[0].authenticated;
console.log("Authenticated:",auth)
 
return(
        <div>
            <nav>
              <Link to="/">Home</Link> &nbsp;&nbsp;
              <Link to="/films/:filmId">Film Details</Link> &nbsp;&nbsp;
              <Link to="/pick-seats/:showingId">Pick Seats</Link> &nbsp;&nbsp;
              <Link to="/tickets">Tickets</Link>&nbsp;&nbsp;
              <Link to="/cart">Cart</Link>&nbsp;&nbsp;
              {!auth && <Link to="/login">Login</Link>}&nbsp;&nbsp;
              <Link to="/login">Login</Link>&nbsp;&nbsp;
              <Link to="/logout">Logout</Link>&nbsp;&nbsp;
              <Link to="/checkout">Checkout</Link> &nbsp;&nbsp;
          </nav>
            <ShowingTimes/>
        </div>
    )
}