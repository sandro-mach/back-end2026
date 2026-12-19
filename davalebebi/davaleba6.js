// ===== საშინაო დავალება - ლექცია 6 =====

// ---------- 1. პირველი ფუნქცია ----------
console.log("--- 1 ---");
function greet(name = "სტუმარი") {
  console.log(`გამარჯობა, ${name}!`);
}
greet("nika");
greet("luka");
greet("ana");
greet(); // default მნიშვნელობა

// ---------- 2. return ----------
console.log("--- 2 ---");
function add(a, b) {
  return a + b;
}
function isAdult(age) {
  return age >= 18;
}
function getFullName(first, last) {
  const f = first[0].toUpperCase() + first.slice(1).toLowerCase();
  const l = last[0].toUpperCase() + last.slice(1).toLowerCase();
  return `${f} ${l}`;
}
console.log(add(2, 3));
console.log(isAdult(18), isAdult(15));
console.log(getFullName("nika", "bakradze"));

// კითხვა: რა განსხვავებაა console.log-სა და return-ს შორის ფუნქციის შიგნით?
// პასუხი: console.log მხოლოდ ბეჭდავს მნიშვნელობას ეკრანზე (კონსოლში),
// ფუნქცია კი არაფერს აბრუნებს (undefined). return კი მნიშვნელობას უბრუნებს
// იმას, ვინც ფუნქცია გამოიძახა, ამ მნიშვნელობის შენახვა (let x = add(1,2)),
// გამოთვლებში გამოყენება ან სხვაგან გადაცემა შეიძლება. return-ის შემდეგ
// ფუნქცია წყდება.

// ---------- 3. arrow function ----------
console.log("--- 3 ---");
const addArrow = (a, b) => a + b;
const isAdultArrow = (age) => age >= 18;
const getFullNameArrow = (first, last) =>
  `${first[0].toUpperCase()}${first.slice(1).toLowerCase()} ${last[0].toUpperCase()}${last.slice(1).toLowerCase()}`;
console.log(addArrow(2, 3));
console.log(isAdultArrow(18), isAdultArrow(15));
console.log(getFullNameArrow("nika", "bakradze"));

// ---------- 4. filter ----------
console.log("--- 4 ---");
let nums = [3, -7, 12, 0, -1, 25, 8, -20];
const positives = nums.filter((n) => n > 0);
const evens = nums.filter((n) => n % 2 === 0);
const between = nums.filter((n) => n > 5 && n < 20);
console.log("დადებითები:", positives); // [3, 12, 25, 8]
console.log("ლუწები:", evens); // [12, 0, 8, -20]
console.log("5-სა და 20-ს შორის:", between); // [12, 8]

// ---------- 5. map ----------
console.log("--- 5 ---");
let prices = [10, 25, 40, 5];
const doubled = prices.map((p) => p * 2);
const discounted = prices.map((p) => p * 0.9);
console.log("საწყისი:", prices); // უცვლელია
console.log("გაორმაგებული:", doubled);
console.log("10% ფასდაკლებით:", discounted);

// ---------- 6. filter + map ჯაჭვი ----------
console.log("--- 6 ---");
let students = ["nika", "luka", "mariami", "giorgi", "ana"];
const result6 = students
  .filter((name) => name.length > 4)
  .map((name) => name.toUpperCase());
console.log(result6); // ["MARIAMI", "GIORGI"]

// ---------- 7. some და every ----------
console.log("--- 7 ---");
let ages = [22, 17, 30, 19];
console.log("არის არასრულწლოვანი?", ages.some((a) => a < 18)); // true
console.log("ყველა სრულწლოვანია?", ages.every((a) => a >= 18)); // false
// რატომ აბრუნებს every false-ს, თუ მხოლოდ ერთია არასრულწლოვანი?
// every ამოწმებს, რომ პირობა ყველა ელემენტისთვის სრულდება. საკმარისია
// ერთი ელემენტიც, რომელიც პირობას არ აკმაყოფილებს (17), რომ "ყველა" უკვე
// აღარ არის სიმართლე, ამიტომ შედეგი false-ია.

// ---------- 8. reduce ----------
console.log("--- 8 ---");
let cart = [12, 40, 7, 100, 15];
const sum = cart.reduce((acc, x) => acc + x, 0);
const max = cart.reduce((acc, x) => (x > acc ? x : acc), cart[0]);
console.log("ჯამი:", sum); // 174
console.log("მაქსიმუმი:", max); // 100

// ---------- 9. sort ----------
console.log("--- 9 ---");
let scores = [45, 100, 7, 33, 90, 5];
// sort() ცვლის თავად მასივს, ამიტომ ყოველ ჯერზე ასლზე ვმუშაობთ ([...scores])
console.log("sort() არგუმენტის გარეშე:", [...scores].sort());
// [100, 33, 45, 5, 7, 90]
// გასაკვირია, რომ 100 პირველია, 5 და 7 კი 33-ის შემდეგ. მიზეზი: sort()
// ნაგულისხმევად ელემენტებს სტრინგებად აქცევს და ასო-ასო (ლექსიკოგრაფიულად)
// ადარებს: "100" < "33" < "45" < "5" < "7" < "90", რადგან "1" < "3" < "4" < "5"...
console.log("ზრდადობით:", [...scores].sort((a, b) => a - b));
// [5, 7, 33, 45, 90, 100]
console.log("კლებადობით:", [...scores].sort((a, b) => b - a));
// [100, 90, 45, 33, 7, 5]

// ---------- 10. == და === ----------
console.log("--- 10 ---");
console.log(8 == "8"); // true  (== ტიპს გარდაქმნის)
console.log(8 === "8"); // false (ტიპი განსხვავებულია)
console.log(0 == false); // true
console.log(0 === false); // false
console.log("" == 0); // true
console.log(null === undefined); // false
// რატომ ვურჩევთ ===-ს?
// == შედარებამდე ტიპებს ავტომატურად გარდაქმნის (type coercion), ამიტომ
// მიიღება მოულოდნელი შედეგები (0 == false, "" == 0). === ამოწმებს როგორც
// მნიშვნელობას, ისე ტიპს და არაფერს გარდაქმნის, ამიტომ უფრო ზუსტი და
// პროგნოზირებადია, ნაკლებია ფარული შეცდომები.

// ---------- 11. ობიექტი ----------
console.log("--- 11 ---");
const book = {
  title: "The Hobbit",
  author: "J.R.R. Tolkien",
  year: 1937,
  pages: 310,
};
console.log(book.title);
console.log(book.author);
console.log(book.year);
console.log(book.pages);
book.isRead = false; // ახალი თვისება
book.pages = 320; // შეცვლა
delete book.year; // წაშლა
console.log(book);
// რატომ შეგვიძლია const ობიექტის შეცვლა?
// const კრძალავს ცვლადის თავიდან მინიჭებას (book = {...}), ანუ ცვლადი
// ყოველთვის ერთსა და იმავე ობიექტზე მიუთითებს მეხსიერებაში. თავად ობიექტის
// შიგთავსი (თვისებები) კი არ არის "გაყინული", მისი შეცვლა თავისუფლად შეიძლება.
// (ისევე, როგორც const მასივში push-ი მუშაობს, ლექცია 1.)

// ---------- 12. destructuring ობიექტზე ----------
console.log("--- 12 ---");
const user = { name: "luka", age: 22, city: "batumi" };
const { name, age, city } = user;
console.log(`${name} არის ${age} წლის და ცხოვრობს ქალაქში ${city}`);
const { phone } = user;
console.log(phone); // undefined
// ობიექტში phone თვისება არ არის და JS შეცდომას არ აგდებს, არარსებული
// თვისების წაკითხვისას ყოველთვის undefined-ს აბრუნებს. destructuring-იც ასე იქცევა.

// ---------- 13. ბონუსი ----------
console.log("--- 13 ---");
let products = [
  { name: "laptop", price: 1500 },
  { name: "mouse", price: 30 },
  { name: "phone", price: 900 },
  { name: "cable", price: 10 },
];

const getExpensive = (list) => list.filter((p) => p.price > 100);
const getExpensiveNames = (list) => getExpensive(list).map((p) => p.name);

console.log(getExpensiveNames(products)); // ["laptop", "phone"]

// ფუნქციის გარეთ: ძვირი პროდუქტების ფასების ჯამი
const total = getExpensive(products).reduce((acc, p) => acc + p.price, 0);
console.log("ჯამი:", total); // 2400
