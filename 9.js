let library = {
  books: [
    { title: "JS Basics", pages: 200 },
    { title: "Advanced JS", pages: 350 },
    { title: "Node.js Guide", pages: 400 }
  ]
};
function task9(sahifa) {
  return sahifa.books.reduce((total, book) => total + book.pages, 0);
}
console.log(task9(library));
