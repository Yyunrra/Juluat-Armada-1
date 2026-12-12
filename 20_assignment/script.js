//Iris Nahara B. Juluat | DMMMSU | 2026
//Arrays and Objects

//Task 1: Create and Use an Object

console.log("Task 1: Create and Use an Object");

let book = {
    title: "The Patient",
    author: "Jasper DeWitt",
    pages: 200,
    isRead: false,
};

console.log(
    book.title + " " + book.author + " " + book.pages + " " + book.isRead,
);

console.log(
    book["title"] +
        " " +
        book["author"] +
        " " +
        book["pages"] +
        " " +
        book["isRead"],
);

book.isRead = true;
book.genre = "Psychological thriller";

console.log(book);

//Task 2: Create and Modify an Array of Objects

console.log("Task 2: Create and Modify an Array of Objects");

let movies = [
    {title: "Digger", director: "González Iñárritu", year: 2026},
    {title: "Club Kid", director: "Jordan Firstman", year: 2026},
    {title: "Super Troopers 3", director: "Chandrasekhar", year: 2026},
];

console.log(movies[1].title);

movies[3] = {
    title: "You Can See Everything",
    director: "Nathan Fielder & Lance Oppenheim",
    year: 2026,
};

movies[0].year = 2023;

console.log(movies);

//Task 3: Combine Objects and Arrays

console.log("Task 3: Combine Objects and Arrays");

let student = {
    name: "Iris Nahara",
    age: 21,
    subjects: ["Math", "Science", "History"],
};

console.log(student.subjects[0]);

student.subjects[3] = "Communications";

console.log(student);

//Task 4: Challenge Task (Optional)
//I can't use the name variable for this task because it was already used.

console.log("Task 4: Challenge Task (Optional)");

let recipe = {
    food: "Adobo",
    ingredients: [
        {names: "chicken or pork", quantity: "1 kg"},
        {names: "soy sauce", quantity: "1/2 cup"},
        {names: "vinegar", quantity: "1/8 cup"},
        {names: "garlic", quantity: "3 bulbs"},
    ],
    isVegetarian: false,
};

recipe.ingredients[4] = {names: "water", quantity: "1/2 cup"};

console.log(recipe.ingredients[1].names);

console.log(recipe);
