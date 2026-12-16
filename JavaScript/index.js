let details = [
    { name: "ruthis", age: 23, gender: "male" },
    { name: "murugan", age: 24, gender: "male" }
];

let data=JSON.parse(localStorage.getItem("details"))
localStorage.setItem("details", JSON.stringify(details));

let head=document.getElementById("head")
console.log(head);

console.log();
head.textContent=data[0].age


