const express = require("express");
const fs = require("fs");
const jwt = require("jsonwebtoken");
const router = express.Router();

const booksFile = "./books.json";

// Auth middleware
const auth = (req,res,next)=>{
    const token = req.headers["authorization"];
    if(!token) return res.status(401).json({msg:"No token"});
    try{
        req.user = jwt.verify(token,"secretkey").username;
        next();
    }catch{
        res.status(401).json({msg:"Invalid token"});
    }
};

// Task 1: Get all books
router.get("/",(req,res)=>{
    const books = JSON.parse(fs.readFileSync(booksFile));
    res.json(books);
});

// Task 2: Get book by ISBN
router.get("/isbn/:isbn",(req,res)=>{
    const books = JSON.parse(fs.readFileSync(booksFile));
    const book = books.find(b=>b.isbn===req.params.isbn);
    res.json(book||{});
});

// Task 3: Get books by Author
router.get("/author/:author",(req,res)=>{
    const books = JSON.parse(fs.readFileSync(booksFile));
    const result = books.filter(b=>b.author.toLowerCase()===req.params.author.toLowerCase());
    res.json(result);
});

// Task 4: Get books by Title
router.get("/title/:title",(req,res)=>{
    const books = JSON.parse(fs.readFileSync(booksFile));
    const result = books.filter(b=>b.title.toLowerCase().includes(req.params.title.toLowerCase()));
    res.json(result);
});

// Task 5: Get review
router.get("/review/:isbn",(req,res)=>{
    const books = JSON.parse(fs.readFileSync(booksFile));
    const book = books.find(b=>b.isbn===req.params.isbn);
    res.json(book?{review:book.review}:{});
});

// Task 8: Add/modify review
router.put("/review/:isbn",auth,(req,res)=>{
    const books = JSON.parse(fs.readFileSync(booksFile));
    const book = books.find(b=>b.isbn===req.params.isbn);
    if(!book) return res.status(404).json({msg:"Book not found"});
    book.review = req.body.review;
    fs.writeFileSync(booksFile,JSON.stringify(books));
    res.json({msg:"Review updated",book});
});

// Task 9: Delete review
router.delete("/review/:isbn",auth,(req,res)=>{
    const books = JSON.parse(fs.readFileSync(booksFile));
    const book = books.find(b=>b.isbn===req.params.isbn);
    if(!book) return res.status(404).json({msg:"Book not found"});
    book.review = "";
    fs.writeFileSync(booksFile,JSON.stringify(books));
    res.json({msg:"Review deleted",book});
});

module.exports = router;
