

const products = [
    { name: "Smartphone", price: 800, category: "electronics" },
    { name: "Headphones", price: 150, category: "electronics" },
    { name: "Coffee Maker", price: 100, category: "home appliances" },
    { name: "Blender", price: 250, category: "home appliances" },
    { name: "Laptop", price: 1200, category: "electronics" },
    { name: "T-shirt", price: 50, category: "clothing" },
    { name: "Sneakers", price: 300, category: "clothing" }
  ];
 
// // Case 1. 
 let newproducts = products.filter(list => list.price >200)
    console.log("varer under 200 kr:", newproducts)
    // FILTER: Tar et array og returnerer et nytt array med bare de elementene som oppfyller en betingelse.Her sjekker vi hvert produkt (p) og tar med det i listen hvis prisen er under 200.


let productList = products.map(list => list.name)
    console.log("Liste over alle produkter:",productList)
// MAP: Lager et nytt array basert på hvert element, men du velger hva som skal være med.Her tar vi alle produktene og lager en liste som bare inneholder navnene.


let electronicsNames = products
  .filter(list => list.category === "electronics")
  .map(list => list.name);
    console.log("Elektronikk-produkter: ", electronicsNames);
    //   FILTER & MAP: Du kan kjede metodene sammen: først filtrere, så mappe.Først finner vi alle produkter i kategorien "electronics", deretter lager vi en liste med bare navnene.



    let luxuryItems = products.some(list => list.price >1000);
    console.log("Finnes det luksusprodukter over 1000 kr?", luxuryItems);
    // SOME: Sjekker om minst ett element i arrayet oppfyller en betingelse.Her sjekker vi om det finnes noen produkter som koster mer enn 1000.

    let totalValue = products.reduce((sum, p)=> sum + p.price, 0);
    console.log("Total verdi av varelager er:" , totalValue);
    // REDUCE:Brukes til å "redusere" et array til én verdi – ofte summen av tall. Vi starter med 0 og legger til prisen for hvert produkt. Resultatet blir totalverdien av lageret.

    // Case 2:
let cheapElectronics = products
.filter(p => p.category === "electronics" && p.price < 200); 

console.log ("Elektronikk under 200 kr:", cheapElectronics);
// Når du bruker .filter, kan du kombinere flere betingelser med &&.bare de produktene som er elektronikk OG under 200 kr blir med i den nye listen.

let allProducts = products.map(list => list.name)
 console.log("Alle produkter:", allProducts);
//  Her velger vi alle produktene og lager en liste med bare navnene.

let clothingList = products
.filter(list => list.category === "clothing" ) 
.map(list => list.name); 
console.log("Alle varer i kategorien clothing:", clothingList);
//  Her finner vi først alle varer i kategorien "clothing", ved hjelp av .filter, og lager deretter en liste med bare navnene ved hjelp av .map.

let dyreVarer = products.some((p) => p.price > 1000);
console.log("Finnes det varer over 1000 kr?", dyreVarer);
// Her sjekker vi om det finnes noen produkter som koster mer enn 1000 kr ved hjelp av .some.

let lagerTotal = products.reduce((sum,p)=> sum + p.price, 0);
console.log("Total verdi på alle varer i lager er:", lagerTotal);
// Brukes når du vil ha én verdi ut av et helt array. Typiske bruksområder: summere tall, regne gjennomsnitt, telle antall, slå sammen tekst.



// .filter() → plukke ut noen elementer

// .map() → transformere elementene

// .some() → sjekke om noe finnes

// .reduce() → regne ut en total


// Online store - Alvas Magiske Marked
 

// Les oppgaveteksten NØYE.

// Legg til kommentarer i koden din som kort beskriver hva koden gjør.

// Du får et objekt-array som representerer produkter i en nettbutikk, Alvas Magiske Marked. Alva er en innovativ gründer som selger alt fra elektronikk til klær og kjøkkenapparater. En dag møter hun en utfordring: hun trenger hjelp til å analysere produktlisten sin for å få bedre kontroll på lageret.

// Kan du hjelpe Alva med å løse problemene hennes? Hvis du klarer det, lover hun deg 20% rabatt på hele butikken! 🎉

// Case 1. 
// Finn de mest prisgunstige varene for Alva
// Bruk .filter() for å hente ut alle produkter som koster mindre enn 200 gullmynter. Disse varene selger hun ofte ut raskt, og hun vil gjerne ha dem samlet i en liste.

// Lag en liste med produktnavnene for rask oversikt
// Bruk .map() for å lage en liste som kun inneholder navnene på produktene. Alva vil bruke denne listen til å skrive ut skilt i butikken.

// Finn de populære elektronikk-varene
// Alva elsker elektronikk, men hun har mistet oversikten over hva som finnes i denne kategorien. Bruk en kjedet kombinasjon av .filter() og .map() for å lage en liste som kun inneholder navnene til produktene i kategorien "electronics".

// Finn luksusproduktene i Alvas sortiment
// Bruk .some() for å sjekke om det finnes produkter som koster mer enn 1000 gullmynter. Hvis ja, vil Alva legge dem i et spesielt luksushjørne i butikken.

// Regn ut verdien av hele Alvas lager
// Bruk .reduce() for å finne den totale kostnaden av alle produktene. Alva må vite dette for å sette riktig pris på forsikringen av varene sine.

 

//  Case 2: 
// Alva har bestemt seg for å rydde opp i lageret sitt ved å kjøre et stort salg. Hun trenger din hjelp til å analysere produktene og finne de beste måtene å sette opp tilbudene på.

 
// Finn alle produkter i kategorien "electronics" som koster mindre enn 200 – disse skal få en ekstra rabatt for å bli solgt ut raskt.
// Lag en liste med navnene på alle produktene - slik at Alva kan printe ut et reklameark for salget.
// Finn navnene på alle produkter i kategorien "clothing" – klær selger alltid godt, og Alva vil markedsføre disse spesielt.
// Sjekk om det finnes produkter som koster mer enn 1000 – de dyre produktene kan være litt vanskelige å selge, og Alva vurderer å gi spesialtilbud på dem.
// Regn ut hvor mye hele lageret er verdt før salget starter - Så Alva vet hvor mye hun kan tjene.
// Nå er det opp til deg å hjelpe Alva med å få kontroll på butikken sin! 👩‍💻✨