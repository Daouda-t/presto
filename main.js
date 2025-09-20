let navbar = document.querySelector('#navbar');
let links = document.querySelectorAll('.nav-link');
let logonavbar = document.querySelector('#logonavbar');
let lightsaber = document.querySelector('#lightsaber');
let collapse = document.querySelector('#collapse');
let check = false;

console.log(lightsaber);


window.addEventListener('scroll', ()=>{
    let scrolled = window.scrollY;

    if(scrolled > 0){
        navbar.classList.remove('bg-black');
        navbar.classList.add('bg-yellow');
        collapse.classList.remove('bg-black');
        collapse.classList.add('bg-yellow');
        navbar.style.height = '70px';
links.forEach( (link)=> {
    link.style.color = 'var(--black)';
});
logoNavbarNavbar.src = 'http://127.0.0.1:5500/logo-b.png';
lightsaber.src = 'http://127.0.0.1:5500/media/lightsaber-b.png';
    }else{
        navbar.classList.add('bg-black');
        navbar.classList.add('bg-yellow');
        collapse.classList.add('bg-black');
        collapse.classList.add('bg-yellow');
        navbar.style.height = '140px';
        links.forEach(link => {
    link.style.color = 'var(--yellow)';
});
logonavbar.src = 'http://127.0.0.1:5500/logo-y.png';
lightsaber.src = 'http://127.0.0.1:5500/media/lightsaber-y.png';

    }

});

lightsaber.addEventListener('click', ()=>{
    if(check == false){
        lightsaber.style.transform = 'rotate(90deg)';
        check = true;
    }else{
        lightsaber.style.transform = 'rotate(0deg)';
        check = false;
    }
});





// chiamate sincrone
// setinterval(): crea un loop infinito in cui posiamo posiamo gestire la durata del singole interazione
// setinterval  e una funziona che vole due parametri: il primo parametro e la calback il seconda e l'intervallo
//  di tempo che deve passare tra un intervallo e l'altra
// clearinterval(): pulire un setinterval
// settimeout: fa partire un blocco di istruzione dopo tot secondi


let firstNumber = document.querySelector('#firstNumber');
let secondNumber = document.querySelector('#secondNumber');
let thirdNumber = document.querySelector('#thirdNumber');

let conform = true;

function createInterval(n,element, time){
let counter = 0;
let interval = setInterval( ()=>{
    if(counter < n){
    counter++;
    element.innerHTML = counter;
    }else{
        console.log('adesso mi fermo');
        clearInterval(interval);
    }
}, time);

setTimeout(() =>{
    confirm = true;
}, 8000);
}

// intersectionObserver:e una classe del browser che ci occuopa di far una funzine nel momento in cui
// browser sono visibli gli elemennti HTML che noi gli indichiamo
// new: keyworkd che mi permetere di GENERARE un OGGETTO partendo da una classe

let observer = new IntersectionObserver( (entries) => {

entries.forEach( (entries) => {
if (entries.isIntersecting && conform){ 
    createInterval(100, firstNumber, 100);
createInterval(200, secondNumber, 50);
createInterval(300, thirdNumber, 20);
}

});

});

observer.observe(firstNumber);


let review = [
{user: 'Matteo', description: `il piu bel sito annunci del mondo`, rank: 5},
{user: 'Alin', description: `il piu bel sito annunci del mondo`, rank: 1},
{user: 'Michael', description: `il piu bel sito annunci del mondo`, rank: 3},
{user: 'arina', description: `il piu bel sito annunci del mondo`, rank: 5},
]

// star = [
//div
//div
//div
//div
// ]

let swiperwrapper = document.querySelector('.swiper-wrapper');

review.forEach( (recensione)=>{
    let div = document.createElement('div');
    div.classList.add('swiper-slide');
    div.innerHTML = `
    <div class="card-review">
        <p class="lead text-center">${recensione.description}</p>
        <p class="text-center">${recensione.user}</p>
        <div class="d-flex justify-content-center star">

        </div>
      </div>
    `;
    swiperwrapper.appendChild(div);
});

let stars = document.querySelectorAll('.star');

//<i class="fa-solid fa-star"></i>

stars.forEach( (star, index)=>{

    for(let i = 1; i <= reviews[index].rank; i++ ){
let icon = document.createElement('i');
icon.classList.add('fa-solid', 'fa-star');
star.appendChild(icon);

    }
     let difference = 5 - reviews[index].rank;

     for(let i = 1; i <= difference; i++ ){
let icon = document.createElement('i');
icon.classList.add('fa-regular', 'fa-star');
star.appendChild(icon);

    }
});



// swiper
const swiper = new Swiper('.swiper', {
  // Optional parameters
 effect: "flip",
      grabCursor: true,
  loop: true,

  
  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  autoplay:{
    delay:2000,
  },

});