const books = [
  { name: "The Kite Runner", author: "Khaled Hosseini", read: false },
  { name: "The Great Gatsby", author: "Scott Fitzgerald", read: true },
  { name: "1984", author: "George Orwell", read: true },
  { name: "The Alchemist", author: "Paulo Coelho", read: false },
  { name: "Harry Potter", author: "J.K. Rowling", read: false },
];

  const bookList = document.getElementById("book-list")


function booksLibary () {
  bookList.innerHTML= ""
  books.forEach(function (book) {
    const div = document.createElement("div")
    div.textContent = `Book Name: ${book.name} - By ${book.author} - ${book.read ? "Readed" : "Not Readed"}`
    div.classList.add("inner-div")
    const btn = document.createElement("button")
    btn.textContent = "Toggle - Read"
    btn.classList.add("btn-styles")
    btn.addEventListener("click" , function () {
      book.read = !book.read
      booksLibary()
    })

    div.appendChild(btn)
    bookList.appendChild(div)
  })
}

booksLibary()