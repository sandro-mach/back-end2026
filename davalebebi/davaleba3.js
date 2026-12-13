// საშინაო დავალება - ლექცია 3

// ===== 1. trim =====
let input = "     nika     ";

console.log(input);
console.log(input.trim());
console.log(input.length);        // 14
console.log(input.trim().length); // 4
// სხვაობა 10-ია: trim() შლის ჰარებს თავში და ბოლოში (5 + 5),
// ჰარი კი length-ში ითვლება.

// ===== 2. ცარიელი ველის შემოწმება =====
let userInputs = ["   ", "giorgi", "  luka  "];

for (let userInput of userInputs) {
  if (userInput.trim() === "") {
    console.log("ველი ცარიელია");
  } else {
    console.log(`გამარჯობა, ${userInput.trim()}`);
  }
}

// ===== 3. split =====
let sentence = "I love JavaScript very much";
let words = sentence.split(" ");

console.log(words);
console.log(words.length);
console.log(words[0]);
console.log(words[words.length - 1]);

// ===== 4. destructuring =====
let data = "nika bakradze 25 tbilisi";
let [firstName, lastName, age, city] = data.split(" ");

console.log(`${firstName} ${lastName}, ${age} წლის, ცხოვრობს ${city}-ში`);

// ===== 5. თარიღი, მეორე გზა =====
let date = "2026-12-08";
let [year, month, day] = date.split("-");

console.log(`წელი: ${year}, თვე: ${month}, დღე: ${day}`);
// split მირჩევნია: კოდი მოკლეა, ადვილად იკითხება
// და ინდექსების დათვლა არ სჭირდება.

// ===== 6. REST თეორია =====
// ა) GET    - პროდუქტების სიას მხოლოდ ვკითხულობთ.
// ბ) POST   - სერვერზე ახალ მომხმარებელს ვქმნით.
// გ) PUT    - არსებულ ჩანაწერს ვაახლებთ.
// დ) DELETE - კომენტარს ვშლით.
// ე) GET    - პროფილის მონაცემებს მხოლოდ ვიღებთ.

// ===== 7. request და response =====
// Request არის მოთხოვნა, რომელსაც კლიენტი სერვერს უგზავნის,
// response კი სერვერის პასუხი ამ მოთხოვნაზე.
// Front არის ნაწილი, რომელსაც მომხმარებელი ხედავს, back კი სერვერის ნაწილი,
// სადაც მონაცემები მუშავდება და ინახება. Front უგზავნის back-ს request-ს,
// back კი უბრუნებს response-ს.

// ===== 8. ბონუსი: ახალი პროდუქტის დამატება =====
// მეთოდი: POST
// მისამართი: /products
// Headers: Content-Type: application/json
// Body:
// {
//   "name": "Laptop",
//   "price": 2500
// }