import "./styles.css";
//
import AliceLogo from "./AliceCream3.png"// import logo image
const logo= document.createElement("img")
logo.src=AliceLogo
logo.setAttribute("id","logo")
logo.style.alignSelf='center'
//
const header=document.getElementById('header')
const headerStyle=header.style
headerStyle.display='flex'
headerStyle.flexDirection='column'
headerStyle.alignItems='stretch'
headerStyle.background=`linear-gradient(rgba(0,0,0,0.45), rgba(0, 0, 0, 0.45))`
header.prepend(logo)

//
const headerMenu= document.getElementById("header-menu")
const headerMenuStyle=headerMenu.style
headerMenuStyle.display='flex'
headerMenuStyle.justifyContent='center'
headerMenuStyle.width='100%'
headerMenuStyle.gap='3em'
headerMenuStyle.color='rgb(209, 209, 209)'
headerMenuStyle.fontSize='1.4em'
headerMenuStyle.marginTop='0.1%'
headerMenuStyle.marginBottom='0.5%'


//

import{fixedBackground}from "./background.js" //import background function 
import bg from "./pexels-roman-odintsov-4869435.jpg"// import background image
fixedBackground(bg)
// document.getElementById('123').style.backgroundColor='rgba(0, 0, 0, 0.323)'
// branch test
//
const navButton=document.getElementsByClassName("navButton")
const navButtonStyle=navButton.style
navButtonStyle