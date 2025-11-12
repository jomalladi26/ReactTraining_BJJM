import { useNavigate } from "react-router-dom";

export function Checkout(){
    const navigate = useNavigate();
    return (<div>
        <h3>Checkout the tickets</h3>
        <button onClick={()=> navigate("/tickets")}>Buy</button>
    </div>)
}