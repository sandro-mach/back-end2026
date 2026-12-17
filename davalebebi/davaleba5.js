// საშინაო დავალება - ლექცია 5

// ---------- 1. FizzBuzz ----------
console.log("--- 1. FizzBuzz ---");

for (let i = 1; i <= 30; i++) {
  // ჯერ "ორივეზე" უნდა შევამოწმოთ, თორემ FizzBuzz არასდროს დაიბეჭდება
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

// ---------- 2. კალათის ჯამი ----------
console.log("--- 2. კალათის ჯამი ---");

let prices = [12.5, 40, 7.99, 120, 15];
let total = 0;
let maxPrice = prices[0];
let minPrice = prices[0];

for (let i = 0; i < prices.length; i++) {
  total += prices[i];
  if (prices[i] > maxPrice) maxPrice = prices[i];
  if (prices[i] < minPrice) minPrice = prices[i];
}

console.log("ჯამი:", total.toFixed(2));
console.log("ყველაზე ძვირი:", maxPrice);
console.log("ყველაზე იაფი:", minPrice);
console.log("საშუალო:", (total / prices.length).toFixed(2));

if (total > 150) {
  console.log("10% ფასდაკლება გეკუთვნით");
  console.log("ახალი ჯამი:", (total * 0.9).toFixed(2));
}

// ---------- 3. პალინდრომი ----------
console.log("--- 3. პალინდრომი ---");

let words = ["level", "anna", "hello"];

for (let word of words) {
  let isPalindrome = true;

  // საკმარისია ნახევრამდე მისვლა: პირველს ვადარებთ ბოლოს და ა.შ.
  for (let i = 0; i < word.length / 2; i++) {
    if (word[i] !== word[word.length - 1 - i]) {
      isPalindrome = false;
      break;
    }
  }

  console.log(word + ": " + (isPalindrome ? "პალინდრომია" : "არ არის პალინდრომი"));
}

// ---------- 4. ხმოვნების მთვლელი ----------
console.log("--- 4. ხმოვნები ---");

let text = "JavaScript is awesome";
let vowels = "aeiou";
let lower = text.toLowerCase();
let vowelCount = 0;

for (let i = 0; i < lower.length; i++) {
  if (vowels.includes(lower[i])) vowelCount++;
}

console.log("ხმოვნების რაოდენობა:", vowelCount);

// ---------- 5. გამოცდის შედეგები ----------
console.log("--- 5. გამოცდა ---");

let scores = [45, 78, 51, 90, 33, 67, 100, 50];
let passed = 0;
let failed = 0;
let scoreSum = 0;
let highest = scores[0];

for (let i = 0; i < scores.length; i++) {
  if (scores[i] >= 51) {
    passed++;
  } else {
    failed++;
  }
  scoreSum += scores[i];
  if (scores[i] > highest) highest = scores[i];
}

console.log(
  `ჩააბარა: ${passed}, ვერ ჩააბარა: ${failed}, ` +
  `საშუალო: ${(scoreSum / scores.length).toFixed(2)}, უმაღლესი: ${highest}`
);

// ---------- 6. დუბლიკატების გაწმენდა ----------
console.log("--- 6. სტუმრები ---");

let guests = ["nika", "luka", "nika", "mariami", "luka", "giorgi", "nika"];
let uniqueGuests = [...new Set(guests)];

console.log("უნიკალური:", uniqueGuests.join(", "));
console.log("დუბლიკატი:", guests.length - uniqueGuests.length);

// ---------- 7. ორი სია, ერთი ----------
console.log("--- 7. გუნდები ---");

let team1 = ["nika", "luka", "mariami"];
let team2 = ["luka", "giorgi", "nino"];
let allPlayers = [...new Set([...team1, ...team2])];

console.log(allPlayers.join(", "));

// ---------- 8. ლუწი და კენტი ჯამები ----------
console.log("--- 8. ლუწი და კენტი ---");

let nums = [3, 8, 15, 22, 7, 10, 41];
let evenSum = 0;
let oddSum = 0;

for (let i = 0; i < nums.length; i++) {
  if (nums[i] % 2 === 0) {
    evenSum += nums[i];
  } else {
    oddSum += nums[i];
  }
}

console.log("ლუწების ჯამი:", evenSum);
console.log("კენტების ჯამი:", oddSum);

// ---------- 9. ბონუსი ----------
console.log("--- 9. ბონუსი ---");

// პირველი ციკლი ბეჭდავს: 0, 1, 2, 3, 4
// i იწყება 0-დან; როცა 5 ხდება, 5 < 5 მცდარია და ციკლი ჩერდება.
for (let i = 0; i < 5; i++) {
  console.log(i);
}

// მეორე ციკლი ბეჭდავს: 10, 7, 4, 1
// i ყოველ ჯერზე 3-ით მცირდება; შემდეგი იქნებოდა -2, მაგრამ -2 > 0 მცდარია.
for (let i = 10; i > 0; i -= 3) {
  console.log(i);
}

// მესამე ციკლი ბეჭდავს: 1, 2, 3, undefined
let arr = [1, 2, 3];
for (let i = 0; i <= arr.length; i++) {
  console.log(arr[i]);
}

// მესამე ციკლი ბოლოს undefined-ს ბეჭდავს
// პირობაში წერია <= , ამიტომ i ხდება 3, მაგრამ ინდექსები მხოლოდ 0, 1, 2-ია.
// arr[3] არ არსებობს JavaScript შეცდომას არ აგდებს უბრალოდ undefined-ს აბრუნებს.
// გასწორება: i < arr.length