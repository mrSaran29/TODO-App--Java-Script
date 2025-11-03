const inputBox=document.getElementById('inputBox')
const listContainer=document.getElementById('listContainer')

function addtask(){
    if(inputBox.value == ""){
        alert("you must write something!")
    }
    else{
        const li=document.createElement("li")
        li.innerHTML=inputBox.value
        listContainer.appendChild(li)
    }
    inputBox.value=""
}  