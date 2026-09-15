class Book {
  constructor(title, author, isBorrowed = false) {
    this.title = title;
    this.author = author;
    this.isBorrowed = isBorrowed;
  }

  toggleBorrowStatus() {
    this.isBorrowed = !this.isBorrowed;
    return this.isBorrowed;
  }
}

class Library {
  constructor() {
    this.books = [];
  }

  addBook(book) {
    this.books.push(book);
  }

  removeBook(title) {
    const index = this.books.findIndex((b) => b.title === title);
    if (index !== -1) {
      return this.books.splice(index, 1)[0];
    }
    return null;
  }

  findBookByTitle(title) {
    return this.books.find((b) => b.title.toLowerCase() === title.toLowerCase()) || null;
  }

  getAvailableBooks() {
    return this.books.filter((b) => !b.isBorrowed);
  }

  getStatsByAuthor() {
    return this.books.reduce((acc, book) => {
      acc[book.author] = (acc[book.author] || 0) + 1;
      return acc;
    }, {});
  }
}

const library = new Library();

const book1 = new Book("Война и мир", "Лев Толстой");
const book2 = new Book("Анна Каренина", "Лев Толстой");
const book3 = new Book("Преступление и наказание", "Федор Достоевский");

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);

console.log(library.books);
book1.toggleBorrowStatus();
console.log(book1.isBorrowed);
console.log(library.getAvailableBooks());
console.log(library.findBookByTitle("Война и мир"));
console.log(library.getStatsByAuthor());
library.removeBook("Анна Каренина");
console.log(library.books);

if (typeof document !== "undefined") {
  let currentFilter = "all";

  const titleInput = document.getElementById("title-input");
  const authorInput = document.getElementById("author-input");
  const searchInput = document.getElementById("search-input");
  const searchBtn = document.getElementById("search-btn");
  const searchResult = document.getElementById("search-result");
  const filterAllBtn = document.getElementById("filter-all-btn");
  const filterAvailableBtn = document.getElementById("filter-available-btn");
  const statsBtn = document.getElementById("stats-btn");
  const statsOutput = document.getElementById("stats-output");
  const booksList = document.getElementById("books-list");
  const addForm = document.getElementById("add-form");

  function render() {
    booksList.innerHTML = "";
    const list = currentFilter === "available" ? library.getAvailableBooks() : library.books;
    list.forEach((book) => {
      const li = document.createElement("li");
      const statusText = book.isBorrowed ? "[Borrowed]" : "[Available]";
      li.textContent = `${book.title} - ${book.author} ${statusText} `;

      const toggleBtn = document.createElement("button");
      toggleBtn.textContent = "Toggle status";
      toggleBtn.onclick = () => {
        book.toggleBorrowStatus();
        render();
      };

      const removeBtn = document.createElement("button");
      removeBtn.textContent = "Remove";
      removeBtn.onclick = () => {
        library.removeBook(book.title);
        render();
      };

      li.appendChild(toggleBtn);
      li.appendChild(removeBtn);
      booksList.appendChild(li);
    });
  }

  if (addForm) {
    addForm.onsubmit = (e) => {
      e.preventDefault();
      const title = titleInput.value.trim();
      const author = authorInput.value.trim();
      if (title && author) {
        library.addBook(new Book(title, author));
        titleInput.value = "";
        authorInput.value = "";
        render();
      }
    };
  }

  if (searchBtn) {
    searchBtn.onclick = () => {
      const query = searchInput.value.trim();
      if (!query) {
        searchResult.textContent = "";
        return;
      }
      const found = library.findBookByTitle(query);
      if (found) {
        const status = found.isBorrowed ? "[Borrowed]" : "[Available]";
        searchResult.textContent = `${found.title} - ${found.author} ${status}`;
      } else {
        searchResult.textContent = "Not found";
      }
    };
  }

  if (filterAllBtn) {
    filterAllBtn.onclick = () => {
      currentFilter = "all";
      render();
    };
  }

  if (filterAvailableBtn) {
    filterAvailableBtn.onclick = () => {
      currentFilter = "available";
      render();
    };
  }

  if (statsBtn) {
    statsBtn.onclick = () => {
      const stats = library.getStatsByAuthor();
      statsOutput.innerHTML = "";
      const ul = document.createElement("ul");
      for (const [author, count] of Object.entries(stats)) {
        const li = document.createElement("li");
        li.textContent = `${author}: ${count}`;
        ul.appendChild(li);
      }
      statsOutput.appendChild(ul);
    };
  }

  if (booksList) {
    render();
  }
}
