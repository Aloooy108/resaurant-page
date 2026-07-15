import "./styles.css";
//
import AliceLogo from "./AliceCream2.png"
const logo= document.createElement("img")
logo.src=AliceLogo
logo.setAttribute("id","logo")
const logodiv=document.getElementById('iceLogo')
logodiv.appendChild(logo)
//

import{fixedBackground}from "./background.js" //import background function 
import bg from "./pexels-roman-odintsov-4869435.jpg";// import background image
fixedBackground(bg)
