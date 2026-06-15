import "./styles.css";
import AliceLogo from "./AliceCream2.png"

const logo= document.createElement("img")
logo.src=AliceLogo
logo.setAttribute("id","logo")
const logodiv=document.getElementById('iceLogo')


logodiv.appendChild(logo)

