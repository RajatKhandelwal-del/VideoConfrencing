import "../App.css"
import {Link} from "react-router-dom"
export default function LandingPage(){
    return(
        <div className="landingPageContainer">
            <nav>
                <div className="navHeader">
                    <h2>VideoNest</h2>
                </div>
                <div className="navList">
                    <p>Join as guest</p>
                    <p>Register</p>
                    <div role="button">
                        Login
                    </div>
                </div>
            </nav>
            <div className="landingMainContainer">
                <div className="demoHeading">
                    <h1><span style={{color:"rgb(233, 233, 4)"}}>Connect</span> with your loved ones</h1>
                    <p>Cover a distance with VideoNest</p>
                    <div role="button">
                        <Link className="HomeBtn" to={"/home"}>Get Started</Link>
                    </div>
                </div>
                <div className="demoImg"><img src="/video-chatting.jpg" alt="" /></div>
            </div>
        </div>
    )
}