const booksContainer = document.querySelector(".books-container")
const book = document.querySelector(".book")
const Form = document.querySelector(".form")




Form.addEventListener("submit", function(event){
    event.preventDefault();
    const titleData = document.getElementById("title")
    const authorData = document.getElementById("author")
    const pagesData = document.getElementById("pages")
    const statusData = document.getElementById("status")

    const titleValue = titleData.value
    const authorValue = authorData.value
    const pagesValue = pagesData.value 
    const statusValue = statusData.checked

    let newBook = new Book(titleValue,authorValue,pagesValue,statusValue)
    /*l'appel ne change pas*/ 
    addBookToLibrary(newBook)
    booksContainer.innerHTML=""
    DisplayArray(myLibrary)
})

const myLibrary=[];




class Book{
    constructor(title, author, pages, status){
        this.title = title;
        this.author=author;
        this.pages=pages;
        this.status=status;
        this.id=crypto.randomUUID()
        
    }
    get info(){
        let description =`${this.title} written by ${this.author}, ${this.pages} pages, ${this.status}, id : ${this.id}`;
        return description
    }
}



function addBookToLibrary(bookToAdd){
    
    myLibrary.push(bookToAdd)

}

function DisplayArray(array){
    for(let i = 0; i<array.length ; i++){
        let newDiv = document.createElement("div")
        newDiv.classList.add("book")
        let newTitle = document.createElement("h3")
        newTitle.textContent = array[i].title

        let newAuthor = document.createElement("p")
        newAuthor.textContent = "By "+array[i].author

        let newPages = document.createElement("p")
        newPages.textContent=array[i].pages +" pages"

        let readButton = document.createElement("button")
        readButton.textContent="Mark as read"
        newDiv.appendChild(newTitle)
        newDiv.appendChild(newAuthor)
        newDiv.appendChild(newPages)
        newDiv.appendChild(readButton)
        booksContainer.appendChild(newDiv)
        if(array[i].status){
            newDiv.classList.add("green-background")
        }
        else{
            newDiv.classList.add("red-background")
        }
        readButton.dataset.bookId = array[i].id
        readButton.addEventListener("click", function(event){
            const bookId = event.target.dataset.bookId;
            const bookToUpdate = myLibrary.find(book => bookId === book.id)
            if (bookToUpdate) {
            bookToUpdate.status = !bookToUpdate.status;
            
            booksContainer.innerHTML = "";
            DisplayArray(myLibrary);
}
        })
        
    }
}

document.addEventListener('DOMContentLoaded', (event) => {
    DisplayArray(myLibrary);
});