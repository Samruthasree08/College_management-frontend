import "./AWSCard.css"
import arrow from "./../assets/download.png" 
function AWSCard({head,para}) {
    return (
        <div className="card">
            <h2>{head}</h2>
            <p>{para}</p>
            <img src={arrow} alt="right-arrow" />    
        </div>
    );
}
export default AWSCard;