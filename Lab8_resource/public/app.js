let allBooks = []; // store all books for search

async function loadBooks() {
  const response = await fetch("/books");
  allBooks = await response.json(); // save books globally
  renderBooks(allBooks); // show all books
}

function renderBooks(books) {
  const bookList = document.getElementById("book-list");

  bookList.innerHTML = books
    .map(book => `
      <p>
        ${book.bookNo}. ${book.bookName}
        <button onclick="deleteBook(${book.bookNo})">Delete</button>
      </p>
    `)
    .join("");
}

async function deleteBook(bookNo) {
  await fetch(`/books/${bookNo}`, { method: "DELETE" });
  loadBooks(); // refresh book list
}

// 🔍 Search function
document.getElementById("search").addEventListener("input", e => {
  const keyword = e.target.value.toLowerCase();

  const filtered = allBooks.filter(book =>
    book.bookName.toLowerCase().includes(keyword)
  );

  renderBooks(filtered);
});

// ✅ Show all books button
function showAllBooks() {
  renderBooks(allBooks);
}

window.addEventListener("DOMContentLoaded", loadBooks);
