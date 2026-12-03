// დავალება 1
const tweet = "დღეს პირველად დავწერე JavaScript კოდი!";
const maxLength = 280;

const used = tweet.length;
const remaining = maxLength - used;

console.log("სიმბოლოები:", used);
console.log("დარჩენილია:", remaining);
// დავალება 2
// const: სახელი და გვარი არ იცვლება
const firstName = "ნინო";
const lastName = "ბერიძე";

// let: ადამიანი შეიძლება გადავიდეს სხვა ქალაქში
let city = "თბილისში";

// let: ასაკი ყოველ წელს იზრდება
let age = 21;

const sentence =
  "მე ვარ " +
  firstName +
  " " +
  lastName +
  ", ვცხოვრობ " +
  city +
  ", " +
  age +
  " წლის ვარ";

console.log(sentence);
console.log(sentence.length);
// დავალება 3
"".length; // 0	ცარიელი სტრიქონი
" ".length; // 1	ინტერვალიც სიმბოლოა
"hello".length; // 5	5 ასო
"😀".length; // 2	ემოჯი 2 სიმბოლოსგან შედგება
typeof "5"; // "string"	ბრჭყალებშია, ანუ ტექსტია
typeof 5; // "number"	რიცხვია
"5" + 5; // "55"	სტრიქონების გაერთიანება ხდება, ამიტომ რიცხვი ტექსტად გადაიქცევა
// დავალება 4
//ა
const name = "Nino";
name = "Giorgi";
//შეცდომა: TypeError: Assignment to constant variable.
// რატომ: const ცვლადს ინიციალიზაციის შემდეგ ახალი მნიშვნელობა ვეღარ მიენიჭება.
//ბ
let score = 10;
let total = score + bonus;
//შეცდომა: ReferenceError: bonus is not defined
// რატომ: bonus ცვლადი არ არის განსაზღვრული, ამიტომ მისი გამოყენება გამოიწვევს შეცდომას.
//გ
console.log(greeting);
//შეცდომა: ReferenceError: greeting is not defined
// რატომ: greeting ცვლადი არ არის განსაზღვრული, ამიტომ მისი გამოყენება გამოიწვევს შეცდომას.
// დავალება 5
let a = "hello";
let b = a;
b = "bye";
console.log(a); // "hello"

let obj1 = { text: "hello" };
let obj2 = obj1;
obj2.text = "bye";
console.log(obj1.text); // "bye"
// რატომ1:
//პრიმიტივები (string, number, boolean...) კოპირდება მნიშვნელობით. let b = a ქმნის a-ს
//მნიშვნელობის დამოუკიდებელ ასლს. b-ს შეცვლა a-ზე არ მოქმედებს.
//რატომ2:
//ობიექტები (object, array, function...) კოპირდება მითითებით. let obj2 = obj1 ქმნის obj1-ის
//მითითების ასლს. obj2-ს შეცვლა obj1-ზე მოქმედებს, რადგან ორივე ცვლადი ერთსა და იმავე ობიექტს
//მიჩნევს.
