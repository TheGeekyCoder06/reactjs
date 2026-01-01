let a = true;
let b = false;

function getName(name){
    return name;
}

console.log(a && getName("John"));
console.log(b && getName("Doe"));
console.log(a || getName("Alice"));
console.log(b || getName("Bob"));

let name1 = "Charlie";
let name2 = "Dave";

function multiply(x=1, y=2) {
    return x * y;
}

console.log(multiply(undefined,100))

const persons = [
    {
        name : "Alice", 
        country : "India",
        age: 40
    },
    {
        name : "Bob", 
        country : "Russia",
        age: 40
    },
    {
        name : "Charlie", 
        country : "USA",
        age: 30
    },
]

const getAllNames = persons.map((person , idx) => {
    console.log(person , idx)
    return person.name
})

console.log(getAllNames);

const getPersonFromUSA = persons.find((person , idx) => {
    return person.country === "USA";
})

console.log(getPersonFromUSA);

const getAllPersonAges = persons.filter((person, idx) => {
    return person.age === 40
})

const getAllPeopleNameWhoseAgeis40 = getAllPersonAges.forEach((person)=>{
    console.log(person.name)
})
