const inputbox = document.getElementById("inputBox");
const button = document.getElementById("button");
button.addEventListener('click', (e) => { searchCity(e) })
//button.addEventListener('click', searchCity(inputbox.value)) reuns immediately before anything happens 

//It works for the logging step. Click and Enter both log the text without reloading the page. The arrow function passes the function reference, and e now exists inside searchCity
function searchCity(e) {
    e.preventDefault();
    console.log(inputbox.value);
}





//inputbox.value is read once, at page load, when the box is empty. The value has to be read inside the function that runs on submit, so it picks up what the user typed.


//btn.addEventListener("click", sayHi);         // passes the function: runs on click
//btn.addEventListener("click", sayHi());       // runs sayHi NOW, passes undefined