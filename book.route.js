const express = require('express');
const bookRouter = express.Router();

// Loading the Data Model
const { books, getNextId } = require("../models/book.model");

// Show all books
bookRouter.get("/", (req, res) => {
    res.status(200).json(books);
});

// Show book by id
bookRouter.get("/show/:id", (req, res) => {
    let id = req.params.id;

    let book = books.find((book) => (book.id == id));

    if (!book)
        res.status(200).json({ "message": "No such book found!" });
    else
        res.status(200).json(book);
});

// Sort all books by published_year in descending order
bookRouter.get("/sort/year", (req, res) => {
    let sortedBooks = [...books].sort((a, b) => b.published_year - a.published_year);
    res.status(200).json(sortedBooks);
});

// Show books within a price range
bookRouter.get("/search/:lim1/:lim2", (req, res) => {
    let lim1 = Number(req.params.lim1);
    let lim2 = Number(req.params.lim2);

    let min = Math.min(lim1, lim2);
    let max = Math.max(lim1, lim2);

    let filteredBooks = books.filter((book) => (book.price >= min && book.price <= max));

    if (filteredBooks.length === 0) {
        res.status(200).json({ "message": "No such books found!" });
    } else {
        res.status(200).json(filteredBooks);
    }
});

// Add new book
bookRouter.post("/add", (req, res) => {
    let newBook = req.body;

    newBook.id = getNextId(); // Auto-increment ID

    books.push(newBook);
    res.status(201).json({ "message": "Book added!", "book": newBook });
});

// Update existing book fully
bookRouter.put("/update/:id", (req, res) => {
    let id = req.params.id;

    let index = books.findIndex((book) => (book.id == id));

    if (index === -1) {
        res.status(200).json({ "message": "No such book found!" });
    } else {
        books[index] = { id: Number(id), ...req.body };
        res.status(200).json({ "message": "Book updated!", "book": books[index] });
    }
});

// Update book partially (PATCH)
bookRouter.patch("/update/:id", (req, res) => {
    let id = req.params.id;

    let book = books.find((book) => (book.id == id));

    if (!book) {
        res.status(200).json({ "message": "No such book found!" });
    } else {
        Object.assign(book, req.body);
        res.status(200).json({ "message": "Book partially updated!", book });
    }
});

// Delete a book
bookRouter.delete("/delete/:id", (req, res) => {
    let id = req.params.id;

    let index = books.findIndex((book) => (book.id == id));

    if (index === -1) {
        res.status(200).json({ "message": "No such book found!" });
    } else {
        let deletedBook = books.splice(index, 1);
        res.status(200).json({ "message": "Book deleted!", "deleted": deletedBook });
    }
});

module.exports = bookRouter;
console.log("book router is working");
