function LibraryManager() {
    let books = [
        { id: 1, title: "Clean Code",author: "Martin",available: true  },
        { id: 2, title: "You Don't Know JS",author: "Simpson", available: false },
        { id: 3, title: "Eloquent JS",author: "Haverbeke",available: true }
    ];
    let addBook = (title, author, available) => {
        books.push({id: books.length + 1, title, author, available});
        return books;
    };
    let findByTitle = (title) => {
        return books.find(book => book.title === title);
    }
    let filterAvailable = () => {
      return books.filter(book => book.available);
    };
    let markAllAvailable = () => {
        return books.map(book => {
            if (book.available) {
                return book;
            }
        }).filter(book => book !== undefined);
    };
    let mostrarArray = () => {
        return books;
    };
    let allAvailable = () => {
        return books.every(book => book.available);
    };
    return {
        addBook,
        findByTitle,
        filterAvailable,
        markAllAvailable,
        mostrarArray,
        allAvailable,
    };
}
const library = new LibraryManager();
console.log(library.addBook("Harry Potter", "JK Rowling", true));
console.log(library.findByTitle("Harry Potter"));
console.log(library.filterAvailable());
console.log(library.markAllAvailable());
console.log(library.allAvailable());
