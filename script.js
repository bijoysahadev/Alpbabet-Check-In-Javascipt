// let al= prompt("Enter your Alphabet")
//  if (al==al.toLocaleLowerCas() && al!=al.toUpperCase()) {
//     console.log('THE VALUE IS BIG LETTER');
    
//  }
//  else {
//     console.log("not a number");
    
//  }
let char = prompt("Enter your Value");

if (char === char.toUpperCase() && char !== char.toLowerCase()) {
    console.log("This is a Capital Letter.");
} else if (char === char.toLowerCase() && char !== char.toUpperCase()) {
    console.log("This is a Small Letter.");
} else {
    console.log("This is not an alphabet letter (e.g., a number or symbol).");
}
