let img =document.getElementById("img0");
let x = document.getElementById("ahd");
let waad = document.getElementById("waad")


function colorphone(phone)
{
    img.src = phone
}

function colorbackground(color)
{
    x.style.backgroundColor = color
}

function txt (text)
{
waad.innerHTML = text
waad.style.border = "5px solid white"
waad.style.padding = "20px"
waad.style.color = "black"
waad.style.borderRadius = "0px 25px"
waad.style.fontSize = "25px";
waad.style.textAlign = "center";

}