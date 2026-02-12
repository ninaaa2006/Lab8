import fs from "fs";
import path from "path";

export type Book = {
  bookNo: number;
  bookName: string;
};

type DbShape = { books: Book[] };

//Path tip (works for ts-node and dist build)*****
const dbPath = path.join(process.cwd(), "data", "books.json");

// TODO 1: Implement readDb(): DbShape
// - If file not found: create data folder + books.json with { books: [] }
// - Read file text (utf-8) and JSON.parse
function readDb(): DbShape {
  try {
    if (!fs.existsSync(dbPath)) {
      // create data folder if not exists
      fs.mkdirSync(path.dirname(dbPath), { recursive: true });
      // create books.json with empty books
      fs.writeFileSync(dbPath, JSON.stringify({ books: [] }, null, 2), "utf-8");
    }

    const text = fs.readFileSync(dbPath, "utf-8");
    return JSON.parse(text);
  } catch (err) {
    console.error("Error reading DB:", err);
    return { books: [] };
  }
}

// TODO 2: Implement writeDb(db: DbShape)
// - JSON.stringify(db, null, 2) and writeFileSync utf-8
function writeDb(db: DbShape) {
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");
}

export function readBooks(): Book[] {
  // TODO 3: return readDb().books
  return readDb().books;
}

export function addBook(bookName: string): Book {
  // TODO 4:
  // - read db
  // - find max bookNo
  // - create newBook { bookNo: max+1, bookName }
  // - push, write db
  // - return newBook

  //Always read latest file before writing*****
  const db = readDb();

  // bookNo must be unique and incremental (max + 1)*****
  const maxBookNo =
    db.books.length > 0
      ? Math.max(...db.books.map(b => b.bookNo))
      : 0;

  const newBook: Book = {
    bookNo: maxBookNo + 1,
    bookName: bookName
  };

  db.books.push(newBook);
  //Write updated data back to file
  writeDb(db);

  return newBook;
}

export function deleteBook(bookNo: number): boolean {
  const db = readDb();

  const newBooks = db.books.filter(b => b.bookNo !== bookNo);

  if (newBooks.length === db.books.length) {
    return false; // book not found
  }

  db.books = newBooks;
  writeDb(db);
  return true;
}


