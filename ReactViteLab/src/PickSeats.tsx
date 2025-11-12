import { useParams } from "react-router-dom";

export function PickSeats(){
    const {showingId} = useParams();
    return <div>{showingId}</div>
}