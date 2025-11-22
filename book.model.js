// book.model.js

let books = [
    {
        id: 1,
        title: "The Alchemist",
        author: "Paulo Coelho",
        genre: "Fiction",
        price: 299,
        currency: "INR",
        published_year: 1988,
        in_stock: true
    },
    {
        id: 2,
        title: "Atomic Habits",
        author: "James Clear",
        genre: "Self Help",
        price: 450,
        currency: "INR",
        published_year: 2018,
        in_stock: true
    },
    {
        id: 3,
        title: "Rich Dad Poor Dad",
        author: "Robert T. Kiyosaki",
        genre: "Finance",
        price: 350,
        currency: "INR",
        published_year: 1997,
        in_stock: false
    },
    {
        id: 4,
        title: "Clean Code",
        author: "Robert C. Martin",
        genre: "Programming",
        price: 699,
        currency: "INR",
        published_year: 2008,
        in_stock: true
    },
    {
        id: 5,
        title: "The Psychology of Money",
        author: "Morgan Housel",
        genre: "Finance",
        price: 399,
        currency: "INR",
        published_year: 2020,
        in_stock: true
    }
];

// Auto-increment ID generator
function getNextId() {
    return books.length ? Math.max(...books.map(b => b.id)) + 1 : 1;
}

module.exports = {
    books,
    getNextId
};
