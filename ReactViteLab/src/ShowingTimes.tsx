import { useNavigate } from "react-router-dom";
import { PickSeats } from "./PickSeats";
import "./ShowingTimes.css"

export function ShowingTimes() {
    const date = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
    const data = {
        id: 3491,
        img: "bbt.jpg",
        movie_title: "Big Bang Theory",
        description: "Comedy about a group of friends navigating life and relationships.",
        genre: "Action",
        rating: "PG",
        runtime_minutes: 135,
        theater_name: "Marcus Theatres",
        date: "2025-11-17",
        day_of_week: "Monday",
        showtime: [{id:1,time:"4:00 PM"},{id:2,time:"7:00 PM"}],
        format: "3D",
        price: 15.37,
        available_seats: 135,
        total_seats: 250
    };
    const navigate = useNavigate();
    return (
        <div className="Showtimes">
        <h1>
            Showings for {date}
        </h1>
        <hr />
        <table>
            <tbody>
            <tr>
                <td><img src={data.img} onClick={()=>navigate("/films/"+data.id)}></img></td>
                <td>{data.movie_title}</td>
                <td>{data.description}</td>
                <td>
                    {data.showtime.map((st) => (
                        <button key={st.id} onClick={() => navigate("/pick-seats/" + st.id)}>{st.time}</button>
                    ))}
                </td>
            </tr>
            </tbody>
        </table>
        </div>
    );
}