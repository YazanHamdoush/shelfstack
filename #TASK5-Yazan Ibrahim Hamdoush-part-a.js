class LibraryItem {
  constructor({ id, title }) {
    this.id = id;
    this.title = title;
    this.isAvailable = true;
  }

  describe() {
    return this.title;
  }

  borrow() {
    this.isAvailable = false;
  }

  returnItem() {
    this.isAvailable = true;
  }
}

class Book extends LibraryItem {
  constructor({ id, title, isbn, author }) {
    super({ id, title });
    this.isbn = isbn;
    this.author = author;
  }

  describe() {
    return `${this.title} by ${this.author} (ISBN: ${this.isbn})`;
  }
}

class Member {
  constructor(id) {
    this.id = id;
    this.balance = 0;
  }

  deposit(n) {
    this.balance += n;
  }

  getBalance() {
    return this.balance;
  }
}

class LibraryCatalog {
  constructor() {
    this.items = [];
  }

  addItem(book) {
    this.items.push(book);
  }

  static makeId(prefix) {
    return prefix + Math.floor(Math.random() * 1000);
  }

  registerLoan({ memberId, itemId }) {
    const item = this.items.find(b => b.id === itemId);

    if (item && item.isAvailable) {
      item.borrow();
    }
  }

  snapshotStats() {
    const total = this.items.length;
    const available = this.items.filter(b => b.isAvailable).length;

    return { total, available };
  }
}

const [a, b] = ["b1", "b2"];

const catalog = new LibraryCatalog();

catalog.addItem(new Book({
  id: a,
  title: "Clean Code",
  isbn: "978-0132350884",
  author: "Martin"
}));

catalog.addItem(new Book({
  id: b,
  title: "JavaScript Basics",
  isbn: "12345",
  author: "Rami"
}));

catalog.registerLoan({ memberId: "m1", itemId: "b1" });

console.log(catalog.items[0].describe());

const { total, available } = catalog.snapshotStats();

console.log("total:", total);
console.log("available:", available);