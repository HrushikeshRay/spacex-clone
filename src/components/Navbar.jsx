import { GiHamburgerMenu } from "react-icons/gi"
import Dropdown from "./Dropdown"
import Logo from "./Logo"
import Navlist from "./Navlist"

const Navbar=()=>{
    return(
        <div className="navbar">
            <div className="logodiv">
                <Logo/>
            </div>
            <div className="navlistdiv">
                <Navlist/>
            </div>
            <Dropdown/>
            <div className="hamburger">
                <GiHamburgerMenu size={24} color="white" />
            </div>
        </div>
    )
}
export default Navbar