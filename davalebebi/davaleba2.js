// ===== 1. სახელის გასწორება =====
let name = "gIoRgI";
let fixedName = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
console.log(fixedName); // Giorgi


// ===== 2. ინიციალები =====
let firstName = "nika";
let lastName = "bakradze";
let initials = `${firstName.charAt(0).toUpperCase()}.${lastName.charAt(0).toUpperCase()}.`;
console.log(initials); // N.B.


// ===== 3. თარიღის დაშლა =====
let date = "2026-12-03";
let year = date.slice(0, 4);
let month = date.slice(5, 7);
let day = date.slice(8, 10);
console.log(`წელი: ${year}, თვე: ${month}, დღე: ${day}`);
// წელი: 2026, თვე: 12, დღე: 03


// ===== 4. პაროლის შემოწმება =====
let password = "abc123";
if (password.length < 8) {
  console.log("პაროლი მოკლეა");
} else {
  console.log("პაროლი კარგია");
}

// მეორე ვარიანტის შესამოწმებლად:
password = "abc123456789";
if (password.length < 8) {
  console.log("პაროლი მოკლეა");
} else {
  console.log("პაროლი კარგია");
}


// ===== 5. Truthy / Falsy =====
// ჯერ ვარაუდი (კომენტარებში), მერე გაშვებით შეამოწმე:

if ("") { console.log("კი") } else { console.log("არა") }
// ვარაუდი: "არა" (ცარიელი სტრიქონი falsy-ა)

if (" ") { console.log("კი") } else { console.log("არა") }
// ვარაუდი: "კი" (ინტერვალი უკვე სიმბოლოა, ამიტომ ცარიელი არაა)

if ("0") { console.log("კი") } else { console.log("არა") }
// ვარაუდი: "კი" (სტრიქონი "0" ცარიელი არაა, ამიტომ truthy-ა)

if (0) { console.log("კი") } else { console.log("არა") }
// ვარაუდი: "არა" (რიცხვი 0 falsy-ა)

if ("false") { console.log("კი") } else { console.log("არა") }
// ვარაუდი: "კი" (სტრიქონი "false" ცარიელი არაა, ამიტომ truthy-ა)


// ===== 6. მომხმარებლის ბარათი =====
let user = {
  name: "გიორგი",
  age: 20,
  city: "თბილისი"
};

console.log(`მე ვარ ${user.name}, ვარ ${user.age} წლის, ვცხოვრობ ${user.city}-ში`);

if (user.age >= 18) {
  console.log("სრულწლოვანია");
} else {
  console.log("არასრულწლოვანია");
}


// ===== 7. ბონუსი: ბარათის ნომრის დამალვა =====
let card = "1234567812345678";
let last4 = card.slice(-4);
console.log(`**** **** **** ${last4}`); // **** **** **** 5678