const myLibrary=[];

function Book(title,author, pages, status){
    this.title = title
    this.author=author
    this.pages = pages
    this.status = status
    this.id = crypto.randomUUID()
    this.info=function(){
    let description =`${this.title} written by ${this.author}, ${this.pages} pages, ${status}, id : ${this.id}`
        return description
    }
}

const book1 = new Book("test","test","test","test")
console.log(book1.info())

function addBookToLibrary(title,author,pages,status){
    bookToAdd = new Book(title,author,pages,status)
    myLibrary.push(bookToAdd)

}

function DisplayArray(array){
    for(let i = 0; i<array.length ; i++){
        console.log(array[i])
    }
}