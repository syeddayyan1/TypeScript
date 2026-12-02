"use strict";
// // let name: string = "Dayyan";
// // let age: number = 22;
// // let city: string = "Karachi";
// // let skills: string[] = ["HTML", "Css", "Java Script", "React", "Tailwind"];
Object.defineProperty(exports, "__esModule", { value: true });
// // console.log(name, age, city, skills);
// let name = "ALi";
// let age = 12;
// let city = "Lahore";
// // Any Type
// let office_name: any = 234;
// let office_skill: string[]| any =["Node","Express",234]
// // Union Types
// let id: string | number
// id = 23;
// id = "Twenty Three"
// // Type Aliases  reusable
// type useData = {
//     name: string;
//     age: number;
//     city: string;
// };
// let user: useData = {
//     name: "Dayyan",
//     age: 22,
//     city: "Pakistan"
// }
// console.log(name,age,city,office_name,id, user, office_skill)
// ---------------------------------------------------------
// Day 02
// Object,Type and Property Modifer
// ? means optional aage na bh den to need nh he or
//  "readonly" bad me hum uski value ko chnage nh krakahty
// type product = {
//     readonly id:number,
//     name: string,
//     description?: string,
//     price:number,
// }
// let Product: product = {
//     id:2,
//     name: "watch",
//     price:1250,
// }
// console.log(Product)
// Reference means 1 ob ko dsre me bh pass karana
// interface user{
//     name:string,
// }
// interface admin extends user{
//     role:string,
// }
// let user1: admin ={
//     name:"Dayyan",
//     role:"admin"
// }
// console.log(user1)
// ----------------------------------------------------------
// Functions
// ---------Function Parameter Types---------
// function name(name:string) {
//     return "Hello" + name;
// }
// console.log(name("Dayyan"))
// function add(num1:number , num2:number) {
//     return num1 + num2;
// }
// console.log(add(2,3))
// -------------Return Type----------------------------
// function name(name1: string, name2: string) :string{
//     return name1+" " +name2;
// }
// console.log(name("Syed", "Dayyan"))
// ---------------- Optional Paramater -------------------------
// function user(name: string, age?: number) {
//     return name + " " + age;
// }
// console.log(user("Dayyan",22))
// ---------------- Defalut Parameter ---------------------------
// function employee(name:string, age:number , country:string="Pakistan") {
//     return(name+" "+age+" "+ country)
// }
// console.log(employee("Dayyan", 22))
// ---------------- Function Type ---------------------------
// let userData: (name: string, age: number) => string
// userData = (name, age) => {
//      return name+" "+age
//  }
// console.log(userData("Dayyan", 22))
// ------------------------ CallBack Function------------------------
function user(name) {
    return "Hello " + name;
}
function user2(callback) {
    console.log(callback("Dayyan"));
}
user2(user);
//# sourceMappingURL=index.js.map