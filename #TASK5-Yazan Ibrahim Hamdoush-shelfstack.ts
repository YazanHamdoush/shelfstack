type BookId = string;
interface Book {
  readonly id: string;
  title: string;
  isbn: string;
  author: string;
}

interface Loan {
  id: string;
  bookId: string;
  memberId: string;
}

// ترجع مصفوفة جديدة بدون تعديل الأصل
function addBook(list: Book[], book: Book): Book[] {
  return [...list, book];
}

// ترجع كتاب أو undefined إذا ما موجود
function findByIsbn(list: Book[], isbn: string): Book | undefined {
  return list.find(b => b.isbn === isbn);
}


const books: Book[] = [];

const book1: Book = {
  id: "1",
  title: "Clean Code",
  isbn: "111",
  author: "Martin"
};

const book2: Book = {
  id: "2",
  title: "JavaScript Basics",
  isbn: "222",
  author: "Rami"
};

const list1 = addBook(books, book1);
const list2 = addBook(list1, book2);

const result = findByIsbn(list2, "222");

console.log(result);