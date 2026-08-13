import "./styles.css";
//

import AliceLogo from "./AliceCream2.png"// import logo image
const logo= document.createElement("img")
logo.src=AliceLogo
logo.setAttribute("id","logo")
const logodiv=document.getElementById('header')
logodiv.prepend(logo)
//

import{fixedBackground}from "./background.js" //import background function 
import bg from "./pexels-roman-odintsov-4869435.jpg"// import background image
fixedBackground(bg)
document.getElementById('123').style.backgroundColor='rgba(0, 0, 0, 0.323)'
// branch 