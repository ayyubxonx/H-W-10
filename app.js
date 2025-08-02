// // 1-masala
// function addToEnd(arr, value) {
//   arr.push(value);
//   return arr;
// }
// console.log("1-masala:", addToEnd([1, 2, 3], 4));

// // 2-masala
// function removeLast(arr) {
//   arr.pop();
//   return arr;
// }
// console.log("2-masala:", removeLast([10, 20, 30, 40]));

// // 3-masala
// function addToStart(arr, value) {
//   arr.unshift(value);
//   return arr;
// }
// console.log("3-masala:", addToStart([2, 3, 4], 1));

// // 4-masala
// function removeFirst(arr) {
//   arr.shift();
//   return arr;
// }
// console.log("4-masala:", removeFirst([5, 6, 7, 8]));

// // 5-masala
// function cleanString(str) {
//   return str.trim();
// }
// console.log("5-masala:", cleanString("   Hello world   "));

// // 6-masala
// function shout(str) {
//   return str.toUpperCase();
// }
// console.log("6-masala:", shout("javascript"));

// // 7-masala
// function hasValue(arr, value) {
//   return arr.includes(value);
// }
// console.log("7-masala:", hasValue([1, 2, 3, 4], 3));
// console.log("7-masala:", hasValue([1, 2, 3, 4], 9));

// // 8-masala
// function startsWithA(str) {
//   return str.startsWith("a") || str.startsWith("A");
// }
// console.log("8-masala:", startsWithA("apple"));
// console.log("8-masala:", startsWithA("Banana"));

// // 9-masala
// function containsApple(arr) {
//   return arr.includes("apple");
// }
// console.log("9-masala:", containsApple(["banana", "apple", "kiwi"]));
// console.log("9-masala:", containsApple(["orange", "kiwi"]));

// // 10-masala
// function getKeys(obj) {
//   return Object.keys(obj);
// }
// console.log("10-masala:", getKeys({ name: "Ali", age: 22 }));

// // 11-masala
// function getValues(obj) {
//   return Object.values(obj);
// }
// console.log("11-masala:", getValues({ name: "Ali", age: 22 }));

// // 12-masala
// function removeSpaces(str) {
//   return str.replaceAll(" ", "");
// }
// console.log("12-masala:", removeSpaces("hello world again"));

// // 13-masala
// function reverseArray(arr) {
//   return arr.reverse();
// }
// console.log("13-masala:", reverseArray([1, 2, 3, 4]));

// // 14-masala
// function objectToEntries(obj) {
//   return Object.entries(obj);
// }
// console.log("14-masala:", objectToEntries({ name: "Ali", age: 22 }));
// // 15-masala
// function hasAdmin(obj) {
//   return obj.hasOwnProperty("admin");
// }
// console.log("15-masala:", hasAdmin({ name: "Ali", admin: true }));
// console.log("15-masala:", hasAdmin({ name: "Ali" }));

// // 16-masala
// function lastThree(str) {
//   return str.slice(-3);
// }
// console.log("16-masala:", lastThree("JavaScript"));
// console.log("16-masala:", lastThree("salom"));

// // 17-masala
// function increaseAge(obj) {
//   let newObj = {};
//   for (let key in obj) {
//     if (key === "age") {
//       newObj[key] = obj[key] + 1;
//     } else {
//       newObj[key] = obj[key];
//     }
//   }
//   return newObj;
// }
// console.log("17-masala:", increaseAge({ name: "Ali", age: 20 }));
// console.log("17-masala:", increaseAge({ name: "Vali" }));

// // 18-masala
// function addComma(str) {
//   return str.replaceAll(" ", ", ");
// }
// console.log("18-masala:", addComma("salom dunyo yana"));
// console.log("18-masala:", addComma("hello world"));

// // 19-masala
// function lastBananaIndex(arr) {
//   return arr.lastIndexOf("banana");
// }
// console.log(
//   "19-masala:",
//   lastBananaIndex(["apple", "banana", "kiwi", "banana"])
// );
// console.log("19-masala:", lastBananaIndex(["apple", "kiwi"]));

// // 20-masala
// function sliceMiddle(arr) {
//   return arr.slice(2, 6);
// }
// console.log("20-masala:", sliceMiddle([1, 2, 3, 4, 5, 6, 7]));

// // 21-masala
// function shortenJS(str) {
//   return str.replaceAll("javascript", "JS");
// }
// console.log("21-masala:", shortenJS("I love javascript. javascript is cool!"));
