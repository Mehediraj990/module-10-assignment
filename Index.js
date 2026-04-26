// 1. Difference between two numbers
function calculateDifference(a, b) {
    return a - b;
}

// 2. Check odd number
function isOdd(num) {
    return num % 2 !== 0;
}

// 3. Find minimum number in array
function findMin(arr) {
    return Math.min(...arr);
}

// 4. Filter even numbers
function filterEvenNumbers(arr) {
    return arr.filter(num => num % 2 === 0);
}

// 5. Sort array descending
function sortArrayDescending(arr) {
    return [...arr].sort((a, b) => b - a);
}

// 6. Lowercase first letter
function lowercaseFirstLetter(str) {
    return str.charAt(0).toLowerCase() + str.slice(1);
}

// 7. Find average
function findAverage(arr) {
    let sum = arr.reduce((total, num) => total + num, 0);
    return sum / arr.length;
}

// 8. Check leap year
function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}


// Function Calls (Output in terminal)

console.log("1. Difference:", calculateDifference(10, 4));
console.log("2. Is Odd:", isOdd(7));
console.log("3. Minimum:", findMin([5, 2, 9, 1, 7]));
console.log("4. Even Numbers:", filterEvenNumbers([1, 2, 3, 4, 5, 6]));
console.log("5. Descending Sort:", sortArrayDescending([3, 8, 1, 6]));
console.log("6. Lowercase First Letter:", lowercaseFirstLetter("Hello"));
console.log("7. Average:", findAverage([10, 20, 30, 40]));
console.log("8. Leap Year:", isLeapYear(2024));