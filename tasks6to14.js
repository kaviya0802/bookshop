const axios = require("axios");
const BASE = "http://localhost:5000/books";
const AUTH = "http://localhost:5000/auth";

// Helper function to pause for screenshots
const wait = ms => new Promise(res => setTimeout(res, ms));

async function runTasks() {
  try {
    // --------------------
    // Task 6: Register user
    // --------------------
    console.log("Task 6: Register user");
    let reg = await axios.post(`${AUTH}/register`, {
      username: "kaviya",
      password: "12345"
    });
    console.log(reg.data);
    await wait(1000);

    // --------------------
    // Task 7: Login user
    // --------------------
    console.log("\nTask 7: Login user");
    let login = await axios.post(`${AUTH}/login`, {
      username: "kaviya",
      password: "12345"
    });
    console.log(login.data);
    const token = login.data.token; // Save JWT token
    await wait(1000);

    // --------------------
    // Task 8: Add/Modify review
    // --------------------
    console.log("\nTask 8: Add/Modify review");
    let addReview = await axios.put(`${BASE}/review/111`, {
      review: "This book is fantastic!"
    }, { headers: { Authorization: token } });
    console.log(addReview.data);
    await wait(1000);

    // --------------------
    // Task 5: Get review for screenshot
    // --------------------
    console.log("\nTask 5: Get review");
    let getReview = await axios.get(`${BASE}/review/111`);
    console.log(getReview.data);
    await wait(1000);

    // --------------------
    // Task 9: Delete review (comment out for screenshots)
    // --------------------
    /*
    console.log("\nTask 9: Delete review");
    let delReview = await axios.delete(`${BASE}/review/111`, {
      headers: { Authorization: token }
    });
    console.log(delReview.data);
    await wait(1000);
    */

    // --------------------
    // Task 10: Get all books using async/await
    // --------------------
    console.log("\nTask 10: Get all books (async/await)");
    let allBooks = await axios.get(BASE);
    console.log(allBooks.data);
    await wait(1000);

    // --------------------
    // Task 11: Get book by ISBN using Promises
    // --------------------
    console.log("\nTask 11: Get book by ISBN (Promise)");
    axios.get(`${BASE}/isbn/111`)
      .then(res => console.log(res.data))
      .catch(err => console.log(err));
    await wait(1000);

    // --------------------
    // Task 12: Get books by Author
    // --------------------
    console.log("\nTask 12: Get books by Author");
    let byAuthor = await axios.get(`${BASE}/author/Author A`);
    console.log(byAuthor.data);
    await wait(1000);

    // --------------------
    // Task 13: Get books by Title
    // --------------------
    console.log("\nTask 13: Get books by Title");
    let byTitle = await axios.get(`${BASE}/title/Book One`);
    console.log(byTitle.data);
    await wait(1000);

    // --------------------
    // Task 14: Project submission (GitHub link)
    // --------------------
    console.log("\nTask 14: Submit project GitHub Link manually in your portal.");
    
  } catch (err) {
    console.log("Error:", err.response ? err.response.data : err.message);
  }
}

// Run all tasks
runTasks();
