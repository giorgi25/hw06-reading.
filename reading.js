// reading.js - a week of reading
let sum = 0;
let bigDays = 0;

for (let day = 1; day <= 7; day++) {
    if (day === 4) {
        continue;
    }

    const pages = 10 + day;
    sum += pages;

    if (pages > 13) {
        bigDays++;
    }
}

const average = sum / 7;
console.log(`Total pages: ${sum}`);
console.log(`Days with more than 13 pages: ${bigDays}`);
console.log(`Average pages per day: ${average}`);

// 200-page book at 15 pages per day
let bookPages = 200;
let daysNeeded = 0;

while (bookPages > 0) {
    bookPages -= 15;
    daysNeeded++;
}

console.log(`The 200-page book will be finished in ${daysNeeded} days`);
