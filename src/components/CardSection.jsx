import { HiArrowRight } from "react-icons/hi2";
let CardSections=({data})=>{
    return(
        <div className="cardsections">
            <div className="mediawrapper">
                {
                  data.img_url ? (<img src={data.img_url} alt="" className="media" />): (<video src={data.video_url} autoPlay muted loop playsInline className="media"/>)
                }
                 <div className="gradient-overlay"></div>
            </div>
            
            <div className={`content ${data.position}`}>
                <h1>{data.heading_text}</h1>
                <p>{data.p_text}</p>
                <button>{data.btn_text} <HiArrowRight /> </button>
            </div>
        </div>
    )
}
export default CardSections