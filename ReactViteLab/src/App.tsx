// ...existing code...
import { Route, Routes, Link, useParams } from "react-router-dom";
import "./App.css";
import { Tickets } from "./Tickets";
import { LandingPage } from "./Landing";
import { PickSeats } from "./PickSeats";
import { FilmDetails } from "./FilmDetails";
import { NotFound } from "./NotFound";

function App() {

  return (
    <>
      <header>
        <Nav />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/filmdetails/:filmId" element={<FilmDetails />} />
          <Route path="/tickets" element={<Tickets />} />
          <Route path="/pickseats/:showingId" element={<PickSeats />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </header>
    </>
  );
}

function Nav() {
  const user = {
    id: 1,
    username: "admin",
    password: "pass",
    first: "Administrative",
    last: "User",
    phone: "(555) 943-2230",
    email: "admin@daam.com",
    imageUrl: "https://randomuser.me/api/portraits/women/70.jpg",
    creditCard: {
      pan: "",
      expiryMonth: 6,
      expiryYear: 2025,
    },
    adminUser: true,
    isServer: false,
  };

  return (
    <div className="appNavigation">
      <h1>Dinner and a Movie</h1>
      <span>
        <Link to="/Films/12345">Films</Link>&nbsp;&nbsp;
      </span>
      <span>
        <Link to="/tickets">Tickets</Link>&nbsp;&nbsp;
      </span>
      <span>
        <Link to="/pickseats/12345">Pick Seats</Link>&nbsp;&nbsp;
      </span>

      {user ? (
        <span>
          <span>
            <Link to="/Account">Account</Link>&nbsp;&nbsp;
          </span>
          <span>
            <Link to="/logout">Logout</Link>&nbsp;&nbsp;
          </span>
          <span>
            <Link to="/cart">Cart</Link>&nbsp;&nbsp;
          </span>
        </span>
      ) : (
        <span>
          <span>
            <Link to="/register">Register</Link>&nbsp;&nbsp;
          </span>
          <span>
            <Link to="/login">Login</Link>&nbsp;&nbsp;
          </span>
        </span>
      )}
    </div>
  );
}

export default App;