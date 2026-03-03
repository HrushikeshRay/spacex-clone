import Navbar from "./Navbar"
import VID1 from "../../src/assets/video/vid1.mp4"
import IMG1 from "../../src/assets/image/img1.jpg"
import VID2 from  "../../src/assets/video/vid2.mp4"
import IMG2 from "../../src/assets/image/img2.jpg"
import VID3 from  "../../src/assets/video/vid3.mp4"
import CardSections from "./CardSection"
import Footer from "./Footer"
const Home=()=>{
    let sections=[
        {   heading_text : "Making life multiplanetary",
            p_text: "SpaceX was founded under the belief that a future where humanity is out exploring the stars is fundamentally more exciting than one where we are not.",
            btn_text:"EXPLORE",
            img_url:null,
            video_url: VID1,
            position: "bottom_left"
        },
        {
            heading_text : "Revolutionizing space technology",
            p_text: "SpaceX’s Starship spacecraft and Super Heavy rocket is a fully reusable transportation system designed to carry both crew and cargo to Earth orbit, the Moon, Mars, and beyond.",
            btn_text:"LEARN MORE",
            img_url:IMG1,
            video_url: null,
            position: "top_right"
        },
        {
            heading_text : "World’s leading launch service provider",
            p_text: "SpaceX leads the world in launches with its reliable, reusable rockets and is developing the fully and rapidly reusable rockets necessary to transform humanity’s ability to access space into something as routine as air travel.",
            btn_text:"RESERVE YOUR RIDE",
            img_url: null,
            video_url: VID2,
            position: "top_left"
        },
        {
            heading_text : "Advancing human spaceflight",
            p_text: "Since returning human spaceflight capabilities to the United States in 2020, SpaceX is helping build a new era where not just hundreds of people, but thousands and ultimately millions will be able to explore space.",
            btn_text:"JOIN A MISSION",
            img_url: IMG2,
            video_url: null,
            position: "top_right"
        },
        {
            heading_text : "Delivering high-speed internet from space",
            p_text: "Starlink is the world’s most advanced satellite constellation in low-Earth orbit, delivering reliable broadband internet capable of supporting streaming, online gaming, video calls, and more.",
            btn_text:"ORDER NOW",
            img_url: null,
            video_url: VID3 ,
            position: "bottom_left"
        }
    ]
    return(
        <div className="home">
            <Navbar/>
            {
                sections.map((pages)=>{
                    return <CardSections data={pages}/>
                })
            }
            <Footer/>
        </div>
    )
}
export default Home