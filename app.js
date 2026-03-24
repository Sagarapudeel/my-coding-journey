const fs = require("fs")

let student = {
  name: "Hem Kumar Paudel",
  age: 22,
  country: "Nepal",
  goals: ["Learn HTML", "Learn CSS", "Learn JavaScript", "Build AI Agents"]
}

let text = "Name: " + student.name + "\n" +
           "Age: " + student.age + "\n" +
           "Country: " + student.country + "\n" +
           "Goals: " + student.goals.join(", ")

fs.writeFileSync("output.txt", text)

console.log("File saved successfully!")
console.log("Check your folder for output.txt")