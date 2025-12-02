1./*string concatenation
use the + operator to concatenation strings,....*/
let dealerName="flory";
let dealerLocation="Nsambya";
let dealerProduct ="maize";
const message="dealer:"+dealerName+"||Location:"+dealerLocation+ "||hisproduct:"+dealerProduct;
console.log(message);

// how coercion work with +//
//when strings comes last
let a=10;
let b=20;                 
let c="30";
let result=(a+b+c);                        // javascript process from left to right ;so  it's "3030 "inside of 60 as resultat ,
console.log(result);                      //  10+20=30 then 30+"30"="3030" :the numbers become string 

//But if string comes first
let x="10";
let y=20;
let z=30;
let result2=(x+y+z);      
console.log(result2)                //all become string resul="102030"

2.//Template Literal practice
let dealerUsername="Arsene";
let loc="kansanga";
let Product="pallet";
let Dealerinfo=`Dealer : ${dealerUsername}||location: ${loc} || produit:${Product}`
console.log(Dealerinfo);


4.//uppercase and lowecase function
let firstName=" Atosha"
let lastName=" Zagabe";
console.log(firstName.toUpperCase(),lastName.toUpperCase())
console.log(firstName.toLowerCase(),lastName.toLowerCase())


let userName="jonathan";
let secondName="kisoga";

let capitalisedName =`${userName[0].toUpperCase()}${userName.slice(1).toLowerCase()}`  //
console.log(capitalisedName)
let capitalisedsecondName =`${secondName[0].toLowerCase()}${secondName.slice(1).toUpperCase()}`  //
console.log(capitalisedsecondName)
// trim 
let initials=`${firstName[0]}.${lastName[0]}`
console.log(initials)

let trimedFirstName=firstName.trim()
let trimedLastName= lastName.trim()

let trimedInitials =`${trimedFirstName[0]}.${trimedLastName[0]}`
console.log(trimedInitials)

let credential=" 1234";
console.log(credential)
let trimedCredential=credential.trim()
console.log(trimedCredential)


let UserName="Isaac Debby"
console.log(UserName)
//split 
let FirstName="isaac debby"
let splitFirstName=FirstName.split("")
console.log(splitFirstName)
//replace 
let country="congo"
console.log(country)
console.log(country.replace("congo","uganda"))
//number to string
let value=20
console.log(String(value),typeof String(value))
let age="23"
console.log(typeof age)
//string to number
let  age2String="23"
let age2=Number(age2String)
console.log(age2,typeof age2)