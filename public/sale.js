/* The current sale, or null when there is none (then /deals says no sale is posted).

   For the next sale, replace null with an object like this, and add the bottle pictures
   to images/deals. When "ends" passes, the whole site goes back to its normal look by itself.
   Times are Jackson time: -06:00 in winter, -05:00 in summer.

   window.JASCO_SALE = {
     name: "Holiday Sale",
     theme: "holiday",            // CSS class theme-holiday in sale.css; leave out for no theme
     ends: "2026-12-31T22:00:00-06:00",
     until: "Prices good through Thursday, December 31, at 10 PM.",
     short: "Through Thursday, December 31, at 10 PM.",
     hours: "Open regular hours, 10 AM to 10 PM.",
     groups: [
       { title: "Cognac", items: [
         { name: "Hennessy VS", pic: "hennessy-vs", size: "750ml", price: "32.99", shelf: "cognac" }
       ] }
     ]
   };

   qty: 2 means "2 for". tax: true shows "Tax included" (nothing is added at the register).
   shelf: the home page bottle it appears beside (whiskey, cognac, tequila, vodka, gin, wine).
          Leave it out to show the deal only on /deals. More than 4 per bottle covers the bottle on phones.
   lead: a line such as "Celebrate with" in place of a price, for a bottle shown without one (/deals only).
   pic: the bottle picture, images/deals/<pic>.webp, cut out on a clear background. */
window.JASCO_SALE = {
  name: "New Year’s Sale",
  ends: "2026-12-31T22:00:00-06:00",
  until: "Prices good Tuesday, December 29, at 10 AM through Thursday, December 31, at 10 PM.",
  short: "Tuesday, December 29, through Thursday, December 31, at 10 PM.",
  hours: "Open regular hours, 10 AM to 10 PM.",
  groups: [
    { title: "Tequila", items: [
      { name: "Don Julio Reposado", pic: "don-julio", size: "750ml", qty: 2, price: "95.00", shelf: "tequila" },
      { name: "Don Julio Reposado", pic: "don-julio", size: "Pint", price: "24.99" },
      { name: "Patrón Silver", pic: "patron", size: "750ml", price: "41.99", shelf: "tequila" },
      { name: "Coramino Reposado", pic: "coramino", size: "750ml", price: "39.99" },
      { name: "Cazadores Reposado", pic: "cazadores-reposado", size: "Pint", qty: 2, price: "20.00" },
      { name: "Cazadores Reposado, Blanco or Pineapple", pic: "cazadores-750", size: "750ml", qty: 2, price: "41.00", shelf: "tequila" },
      { name: "Cazadores Reposado", pic: "cazadores-half-gallon", size: "Half Gallon", price: "39.99" },
      { name: "Lunazul Tequila", pic: "lunazul", size: "Half Gallon", qty: 2, price: "75.00", shelf: "tequila" }
    ] },
    { title: "Cognac & Brandy", items: [
      { name: "Hennessy V.S", pic: "hennessy-175", size: "Half Gallon", price: "69.99", shelf: "cognac" },
      { name: "Hennessy V.S", pic: "hennessy-175", size: "Liter", price: "49.99" },
      { name: "D’Ussé VSOP", pic: "dusse", size: "Half Gallon", price: "87.99" },
      { name: "Paul Masson Brandy", pic: "paul-masson", size: "750ml", qty: 2, price: "20.00", shelf: "cognac" },
      { name: "Rémy Martin VSOP", pic: "remy-vsop", size: "750ml", price: "41.99", shelf: "cognac" },
      { name: "Rémy Martin VSOP", pic: "remy-vsop", size: "Half Gallon", price: "94.99" },
      { name: "Rémy Martin 1738", pic: "remy-1738", size: "750ml", price: "49.99", shelf: "cognac" },
      { name: "Rémy Martin 1738", pic: "remy-1738", size: "Liter", price: "69.99" }
    ] },
    { title: "Whiskey", items: [
      { name: "Crown Royal", pic: "crown-royal", size: "Pint", qty: 2, price: "23.99", shelf: "whiskey" },
      { name: "Jack Daniel’s", pic: "jack-daniels-3l", size: "3 Liter", price: "79.99", shelf: "whiskey" }
    ] },
    { title: "Vodka", items: [
      { name: "Wheatley Vodka", pic: "wheatley", size: "Half Gallon", qty: 2, price: "30.00", shelf: "vodka" },
      { name: "Grey Goose Vodka", pic: "grey-goose", size: "Pint", qty: 2, price: "19.99", shelf: "vodka" }
    ] },
    { title: "Premium Bourbon", items: [
      { name: "Buffalo Trace Bourbon", pic: "buffalo-trace", size: "750ml", price: "28.99", shelf: "whiskey" },
      { name: "Blanton’s Single Barrel, Store Pick or Regular", pic: "blantons", size: "750ml", price: "89.99", shelf: "whiskey" },
      { name: "Blanton’s Gold Store Pick", pic: "blantons-gold", size: "750ml", price: "149.99" }
    ] },
    { title: "Champagne & Sparkling", items: [
      { name: "All Luc Belaire, Mix and Match", pic: "belaire", size: "750ml", qty: 2, price: "50.00", shelf: "wine" },
      { name: "Moët & Chandon Impérial Brut or Nectar Impérial Rosé", pic: "moet", size: "750ml", price: "49.99", shelf: "wine" }
    ] },
    { title: "Pop the good stuff", items: [
      { name: "Ace of Spades", pic: "ace-of-spades", size: "Gold Brut or Rosé", lead: "Toast midnight with" },
      { name: "Don Julio 1942", pic: "don-julio-1942", lead: "Ring in 2027 with" },
      { name: "Rémy Martin XO", pic: "remy-xo", lead: "Celebrate with" },
      { name: "Hennessy X.O", pic: "hennessy-xo", lead: "Start the year with" }
    ] }
  ]
};
