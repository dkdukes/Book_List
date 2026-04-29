import React from 'react'

function Books() {
    const books=[{
        id:1,
        Title:"Don Quixote",
        Author: "Miguel de Cervantes",
        Available:false
    },
    {
        id:2,
        Title:"Ulysses",
        Author: "James Joyce ",
        Available:false
    },
    {
        id:3,
        Title:"In Search of Lost Time",
        Author: "Marcel Proust  ",
        Available:false
    },
    {
        id:4,
        Title:"The Great Gatsby",
        Author: "F. Scott Fitzgerald ",
        Available:false
    },
     {
        id:5,
        Title:"The Catcher in the Rye",
        Author: "J.D. Salinger",
        Available:false
    },
     {
        id:6,
        Title:"1984",
        Author: "George Orwell",
        Available:false
    },
    {
        id:7,
        Title:"The Lord of the Rings",
        Author: "J.R.R. Tolkien",
        Available:false
    },
     {
        id:8,
        Title:"War and Peace",
        Author: "Leo Tolstoy",
        Available:false
    },
    {
        id:9,
        Title:"To Kill a Mockingbird ",
        Author: "Harper Lee",
        Available:false
    },
    {
        id:10,
        Title:"Anna Karenina ",
        Author: "Leo Tolstoy",
        Available:false
    }
];
  return (
   <div>
    <h1 className="px-10 mt-4 text-3xl mb-4 underline">The Top 10 All Time Books</h1>
    <ul>
        {books.map(book=>(
            <li key={book.id} className="mb-4 px-12 list-disc"><span className="text-bold text-xl">{book.Title} </span> by <span className="text-sm">{book.Author}</span></li>
        ))}
    </ul>
   </div>
  )
}

export default Books