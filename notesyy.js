const popbox=document.querySelector(".detailbox")
const addbutn=document.querySelector(".addbutton")
const overlay=document.querySelector(".popupoverlay")
const cancel=document.querySelector('#cancelbook')
const container=document.querySelector(".container")
const addnotes=document.getElementById("addbook")
const titleinput=document.querySelector("#booktitleinput")
const authorinput=document.querySelector("#bookauthorinput")
const descriptioninput=document.querySelector("#bookdescription")

addbutn.addEventListener("click",(e)=>{
    e.preventDefault()
    popbox.style.display="block"
    overlay.style.display="block"
})
cancel.addEventListener('click',(e)=>{
    e.preventDefault()
    popbox.style.display="none"
    overlay.style.display="none"
    titleinput.value = ""
    authorinput.value = ""
    descriptioninput.value = ""
})
addbook.addEventListener("click",(e)=>{
    e.preventDefault()
    if(titleinput.value == ""&& authorinput.value == ""&& descriptioninput.value == ""){
        alert("please give inputs")
        return
    }
    
    var div=document.createElement("div")
    div.setAttribute("class","bookcontainer")
    div.innerHTML=`<h2>${titleinput.value}</h2>
        <h4>${authorinput.value}</h4>
        <p>${descriptioninput.value}</p>
        <button onclick="deletebook(event)" class="notedelete">Delete</button>`
    container.append(div)
    popbox.style.display="none"
    overlay.style.display="none"
    titleinput.value = ""
    authorinput.value = ""
    descriptioninput.value = ""
})
function deletebook(event){
    event.target.parentElement.remove()
}
