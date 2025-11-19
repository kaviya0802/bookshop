const express = require("express");
const fs = require("fs");
const jwt = require("jsonwebtoken");
const router = express.Router();

const booksFile = "./books.json";

// Middleware to check JWT token
const auth = (req, res, next) => {
  const token = req.headers["authorization"];
  if (!token) return res.status(401).json({ msg: "No token" });
  try {
    req.user = jwt.verify(token, "secretkey").username;
    next();
  } catch {
    res.status(401).json({ msg: "Invalid token" });
  }
};

// Task 1: Get all books
router.get("/", (req, res) => {
  const books = JSON.parse(fs.readFileSync(booksFile));
  res.json(books);
});

// Task 2: Get book by ISBN
router.get("/isbn/:isbn", (req, res) => {
  const books = JSON.parse(fs.readFileSync(booksFile));
  const book = books.find(b => b.isbn === req.params.isbn);
  res.json(book || {});
});

// Task 3: Get books by Author
router.get("/author/:author", (req, res) => {
  const books = JSON.parse(fs.readFileSync(booksFile));
  const result = books.filter(b => b.author.toLowerCase() === req.params.author.toLowerCase());
  res.json(result);
});

// Task 4: Get books by Title
router.get("/title/:title", (req, res) => {
  const books = JSON.parse(fs.readFileSync(booksFile));
  const result = books.filter(b => b.title.toLowerCase().includes(req.params.title.toLowerCase()));
  res.json(result);
});

// Task 5: Get review
router.get("/review/:isbn", (req, res) => {
  const books = JSON.parse(fs.readFileSync(booksFile));
  const book = books.find(b => b.isbn === req.params.isbn);
  res.json(book ? { review: book.review } : { review: "No review yet" });
});

// Task 8: Add/modify review
router.put("/review/:isbn", auth, (req, res) => {
  const books = JSON.parse(fs.readFileSync(booksFile));
  const book = books.find(b => b.isbn === req.params.isbn);
  if (!book) return res.status(404).json({ msg: "Book not found" });

  const newReview = req.body.review;
  if (!newReview) return res.status(400).json({ msg: "Review cannot be empty" });

  book.review = newReview;

  // Save updated books.json
  fs.writeFileSync(booksFile, JSON.stringify(books, null, 2));

  res.json({ msg: "Review updated", book });
});

// Task 9: Delete review
router.delete("/review/:isbn", auth, (req, res) => {
  const books = JSON.parse(fs.readFileSync(booksFile));
  const book = books.find(b => b.isbn === req.params.isbn);
  if (!book) return res.status(404).json({ msg: "Book not found" });

  book.review = "";

  fs.writeFileSync(booksFile, JSON.stringify(books, null, 2));

  res.json({ msg: "Review deleted", book });
});

module.exports = router;

