// let name: string = "Dayyan";
// let age: number = 22;
// let city: string = "Karachi";
// let skills: string[] = ["HTML", "Css", "Java Script", "React", "Tailwind"];

// console.log(name, age, city, skills);


let name = "ALi";
let age = 12;
let city = "Lahore";

// Any Type
let office_name: any = 234

// Union Types
let id: string | number
id = 23;
id = "Twenty Three"


// Type Aliases  reusable

type useData = {
    name: string;
    age: number;
    city: string;
};

let user: useData = {
    name: "Dayyan",
    age: 22,
    city: "Pakistan"
}



console.log(name,age,city,office_name,id, user)