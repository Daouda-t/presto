//.json: javascipt object notification

// AAPI: chiavi che ci permete di  raggiungere un .json online

// fatch(): asincrona che ci permette di collegarci ad un json e da esso estrarme il dato sottoforma di primise. 
// .then(): questo metodo permette di convertire la preomise nel dato strutturale e di poterlo utilizzare tale su js

// 1. fatch()= collego al .json e ne ottengo una promise
//2. .then()= converto la promise in un dato strutturale js
//3. .then()= utilizzare il dato ottenuto

// .json(): metedo delle primise che mi permettre di convertirla in oggetto js

fetch('./annunci.json').then( (response)=> response.json() ).then( (data)=> {
   data.sort( (a, b) =>a.price - b.price );

let radiowrapper = document.querySelector('#radiowrapper');
let cardwrapper = document.querySelector('#cardwrapper');


function radioCreate(){
    let categories = data.map( (annucio)=> annucio.category );
    console.log(categories);

 // let uniquecategories = [];

    // // !true
    // // !false

// categories.forEach( (category)=> {
  //   if(  !uniquecategories.includes(category)   ){
//    uniquecategories.push(category)
//     }  
//  });


// set(): classe che mi restituisce, partendo da un array, un nuovo oggetto di tigo set il quale contiene solo valore univoci
// Array,from(): mi permette di convertire un array -like in un array

let uniquecategories = Array.from(new Set(categories));

uniquecategories.forEach( (category)=>{

    let div = document.createElement('div');
    div.classList.add('form-check');
    div.innerHTML = `
    <input class="form-check-input" type="radio" name="categories" id="${category}"
  <label class="form-check-label" for="${category}">
    ${category}
  </label>
    
    `;
    radiowrapper.appendChild(div);
} );

}

radioCreate();

function truncateWord(string){
    if(string.length > 15){
        return string.split('')[0] + '...';
    }else{
        return string;
    }
}


function showCards(array){
    cardwrapper.innerHTML = ''
    array.forEach( (annuncio, i)=> {
        let div = document.createElement('div');
        div.classList.add('card-custom');
        div.innerHTML =`
        <img src="https://picsum.photos/${300 + i}" alt="immagine casuale" class="img-fluid img-card">
         <p class="h2" title="${annuncio.name}">${truncateWord(annuncio.name)}</p>
         <p class="h4">${annuncio.category}</p>
         <p class="lead">${annuncio.price} </p> 
        `;
       cardwrapper.appendChild(div);
    } );
}

showCards(data);

let radioButtons = document.querySelectorAll('.form-check-input');
function filterByCategory(array){
    // in questa functione ho bisogno di ottener un nuovo array partendo da data a gli elementi del nuovo array dorrano soddisfarela
    // conditine per la quale la loro category sia uguale alla categoria che stiano passando alla funzione 

    // la categoria voglio trovare partendo dalla lista di tutti i bottone e usare il metodo .find() 
    // array su questo lista. la condizione da utizzare e' il bottone che possiede l'atributo checked
    let arrayfromNodelist = Array.from( radioButtons);
    let button = arrayfromNodelist.find( (bottone)=> bottone.checked );
    let categoria = button.id;

    // let categoria = Array.from(radioButtons).find( (bottone).checked).id;

    

    if(categoria  != 'All'){
        let filtered = array.filter( (annuncio)=> annuncio.category == categoria );
        return filtered;

    }else{
        return array;
    } 
}



   radioButtons.forEach( (button)=> {
   button.addEventListener('click',()=>{
      setpriceInput(filterByCategory(data));

      globalFilter();
     }) 
   });


   let priceInput = document.querySelector('#priceInput');
   let pricevalue = document.querySelector('#pricevalue');

   function setpriceInput(array){

       // Dopo aver catturato l'input voglio settare come propieta' max dello stesso il  valore piu' alto tra di ogni prodotto.per
       // farlo avro' quindi bisogno di un array che contenga solo i prezzi, a quel punto le ordino in maniera crecente/decrescecnte e prende
       // l'elemento con il valore piu' alto.
       let prices = array.map( (annuncio)=> +annuncio.price );
       prices.sort( (a, b)=> a - b);
       let maxPrice = Math.ceil(prices.pop());
       priceInput.Max = maxPrice;
       priceInput.value = maxPrice; 
       priceValue.innerHTML = maxPrice;
   }
   setpriceInput(filterByCategory(data));

   function filterByPrice(array){
    let filtered = array.filter( (annuncio)=> +annuncio.price <= priceInput.value);
    return filtered;

   }

   priceInput.addEventListener( 'Input' , ()=>{
    pricevalue.innerHTML = priceInput.Value;
    globalFilter();
   });


let wordInput = document.querySelector('#wordInput');
function filterByword(array){
let filtered = array.filter( (annuncio)=> annuncio.name.tolowerCase().includes (wordInput.value.
    tolowerCase()) );
    return filtered;
}

wordInput.addEventListener('input', ()=>{
    filterByword(wordInput.value);
})

// quello di cui abbiamo bisogno e' che ad ogni evento scattino tutte e tre funzioni di filtro ma
// siano applicate tutte e tre sull'array data,bensi siano concatenate ed ognuna filtri il risultato del 
// funczione di filtroprecedente.

   function globalFilter(){
       let filterByCategory = filterByCategory(data); // array filtrato per categoria
       let filterByPrice = filterByPrice(filterByCategory); // array filtrato sia per categoria chepoi prezzo
       let filteredBywork = filterByword(filterByPrice); // array filtrato per categoria, prezzo e pure parola
   
       showCards(filteredBywork);
   }


});