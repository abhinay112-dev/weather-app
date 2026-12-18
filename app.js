const inputbox = document.getElementById("inputBox");
const button = document.getElementById("button");
button.addEventListener('click', (e) => {
    e.preventDefault();
    let cityName = inputbox.value.trim()
    if (cityName === "") {
        console.error("please provide a valid city name")
    }
    else {
        searchCity(cityName)
    }
})
//button.addEventListener('click', searchCity(inputbox.value)) reuns immediately before anything happens 

//It works for the logging step. Click and Enter both log the text without reloading the page. The arrow function passes the function reference, and e now exists inside searchCity
async function searchCity(cityName) {
    try {
        const response = await fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + cityName)
        if (!response.ok) {
            console.log("try again")
            return;
        }
        const data = await response.json()
        if (!data.results) {
            console.log("city not found")
            return;
        }
        console.log(data.results)//if data doesnt conatain result it will give undefine and it is false so the if block will run 
    }
    catch (error) {
        console.log(error.message)
    }

}



// to print json in browser use <pre></pre> tag
// async function searchCity(cityName) {

//     const Response = await fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + cityName)
//     if (!Response.ok) {
//         console.log("try again")
//         return;
//     }
//     const data = await Response.json()
//     if (!data.results) {
//         console.log("city not found")
//         return;
//     }//if data doesnt conatain result it will give undefine and it is false so the if block will run
//     const output = document.getElementById("output")
//     output.innerHTML = JSON.stringify(data, null, 2)

// }


//inputbox.value is read once, at page load, when the box is empty. The value has to be read inside the function that runs on submit, so it picks up what the user typed.


//btn.addEventListener("click", sayHi);         // passes the function: runs on click
//btn.addEventListener("click", sayHi());       // runs sayHi NOW, passes undefined