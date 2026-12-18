const inputbox = document.getElementById("inputBox");
const button = document.getElementById("button");
button.addEventListener('click', searchCity(inputbox.value))
function searchCity(name) {
    console.log(name);
}   