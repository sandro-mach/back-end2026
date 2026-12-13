// საშინაო დავალება - ლექცია 4

// ===== 1. split და ინდექსები =====
let students = "nika luka mariami giorgi";
let names = students.split(" ");

console.log(typeof names);            // object
console.log(names[0]);                // nika
console.log(names[names.length - 1]); // giorgi
console.log(names[1][0]);             // l
console.log(names.length);            // 4

// ===== 2. destructuring =====
let info = "nino beridze frontend kutaisi";
let [name, surname, profession, city] = info.split(" ");

console.log(`${name} ${surname}, ${profession}, ცხოვრობს ${city}-ში`);

// ===== 3. replace და replaceAll =====
let text = "I like cats. cats are cute. cats are funny.";

console.log(text.replace("cats", "dogs"));
console.log(text.replaceAll("cats", "dogs"));
// replace ცვლის მხოლოდ პირველ დამთხვევას, replaceAll კი ყველას.

let phone = "555-12-34-56";
console.log(phone.replaceAll("-", " ")); // 555 12 34 56

// ===== 4. includes =====
let emails = ["nika@gmail.com", "nikagmail.com"];

for (let email of emails) {
  if (email.includes("@")) {
    console.log("ელფოსტა სწორია");
  } else {
    console.log("ელფოსტა არასწორია");
  }
}

console.log("Hello".includes("hello")); // false
// includes განასხვავებს დიდ და პატარა ასოებს: "H" და "h" სხვადასხვაა.

// ===== 5. ternary =====
let score = 55;

console.log(score >= 51 ? "ჩააბარა" : "ვერ ჩააბარა");

if (score >= 51) {
  console.log("ჩააბარა");
} else {
  console.log("ვერ ჩააბარა");
}
// შედეგი ერთნაირია. ternary უფრო მოკლეა და მარტივი არჩევანისთვის გამოდგება,
// if/else კი უკეთესია, როცა ბლოკში რამდენიმე მოქმედებაა.

// ===== 6. ტოკენის ამოღება =====
let response = "Bearer abc123xyz";
let [, token] = response.split(" ");

console.log(token);             // abc123xyz
console.log(`Bearer ${token}`); // Bearer abc123xyz

// ===== 7. იწინასწარმეტყველე, მერე გაუშვი =====
let word = "hello";
word[0] = "J";
console.log(word);          // hello

let arr = [1, 2, 3];
arr[0] = "a";
console.log(arr);           // [ 'a', 2, 3 ]

let mixed = ["nika", 18, null, undefined, {}];
console.log(mixed.length);  // 5
console.log(mixed[1]);      // 18
console.log(mixed[10]);     // undefined
console.log(typeof mixed);  // object
// სტრინგი immutable-ია (მისი სიმბოლო ვერ შეიცვლება), მასივი კი mutable-ია,
// ამიტომ ელემენტის შეცვლა შეიძლება.

// ===== 8. push, pop, shift, unshift =====
let queue = ["nika", "luka"];

queue.push("mariami");
console.log(queue); // [ 'nika', 'luka', 'mariami' ]

queue.unshift("giorgi");
console.log(queue); // [ 'giorgi', 'nika', 'luka', 'mariami' ]

let last = queue.pop();
console.log(last);  // mariami
console.log(queue); // [ 'giorgi', 'nika', 'luka' ]

let first = queue.shift();
console.log(first); // giorgi
console.log(queue); // [ 'nika', 'luka' ]

// ===== 9. ბონუსი =====
let input = "   nika bakradze   ";
let [firstName, lastName] = input.trim().split(" ");

console.log(`${firstName[0].toUpperCase()}.${lastName.charAt(0).toUpperCase()}.`); // N.B.

let fullFirst = firstName[0].toUpperCase() + firstName.slice(1).toLowerCase();
let fullLast = lastName[0].toUpperCase() + lastName.slice(1).toLowerCase();

console.log(`${fullFirst} ${fullLast}`); // Nika Bakradze