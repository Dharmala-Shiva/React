import profile from "./assets/photo.jpg"
import "./style.css"
function Card(){
    return(
        <div className="card">
        <img className="card-image" src={profile} alt="Dharmala Shiva"></img>
        <h2 className="card-title">Dharmala Shiva</h2>
        <p className="card-text">This is Goud from Dharmala</p>  
      </div>
    );
}

export default Card