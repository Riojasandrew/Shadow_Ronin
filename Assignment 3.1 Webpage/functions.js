const button = document.getElementById("btn_shown");
const message = document.getElementById("secretMessage");

button.addEventListener("click", function(){
    if(message.style.display === "none"){
        message.style.display = "block";
    }
    else{
        message.style.display = "none";
    }
});