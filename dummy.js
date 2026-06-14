
const moviename=document.getElementById('movie')
const button=document.getElementById("btn")
button.addEventListener('click',fetchdata)
moviename.addEventListener('input',fetchdata)
function fetchdata()
{
 movie.innerHTML="";
    fetch(`https://www.omdbapi.com/?s=${moviename.value}&apikey=3aa6d3e2`)
.then((res)=>res.json())
.then((data)=> displaydata(data))
.catch((err)=>console.log(err))
}
const movie=document.getElementById('main')

function displaydata (data)
{
console.log(data)
// data response vastai error rayali so idhi okasri chatgpt prefer cheyai ok na
data.Search.forEach((t)=>{
const moviediv=document.createElement('div')
moviediv.classList.add('movie')
const movieimage=document.createElement('img')
movieimage.alt=t.Title
//  errors vastai like console lo avi ela cheyali anati ila ag like em error vachindhi ani
//suppose here poster ledhu so api call ki "NA" ni vastundhi
//so danini manamu cheyali anati ilaga cheyali oke naa

if(t.Poster === "N/A")
{
    movieimage.src =
     "https://placehold.co/300x450?text=No+Poster";
}
else
{
    movieimage.src = t.Poster;
}
movieimage.onerror = () => {
    movieimage.onerror = null; // error handler ni remove chestundi
    movieimage.src =
    "https://placehold.co/300x450?text=No+Poster";
};
const movietitle=document.createElement('h1')
movietitle.textContent=t.Title
moviediv.append(movieimage,movietitle)
movie.appendChild(moviediv)
})
}

 