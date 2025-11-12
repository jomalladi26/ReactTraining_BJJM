import { useParams } from "react-router-dom";

export function FilmDetails(){
      const {filmId} = useParams();

    return <div>{filmId}</div>
}