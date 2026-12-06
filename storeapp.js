const express = require('express');
const app = express();
app.set('view engine', 'ejs'); 
const logRequests = require('./middleware/logger'); 
const authenticateUser = require('./middleware/auth'); 
const checkRole = require('./middleware/role'); 
const errorHandler = require('./middleware/errorHandler'); 
app.use(logRequests);

const port = 3000; 
app.use(express.json());    

let students = [
    {
        id: 1,
        name: ' Rozen Elizalde',
        course: 'BSIT'
    },
    {
        id: 2,
        name: 'Jecelle Flores',
        course: 'BSIT'
    },
    {
        id: 3,
        name: 'Leslie Solomon',
        course: 'BSIT'
    }
];

let books = [];

books.push({ 
    id: 1, book_title: 'Island of Fire', author: 'Jonaxx', category: 'Fiction', publication_year: 2020, availability: 'borrowed'});
books.push({ 
    id: 2, book_title: 'Heartless', author: 'Jonaxx', category: 'Fiction', publication_year: 2023, availability: 'borrowed'});
books.push({ 
    id: 3, book_title: 'The Silent Patient', author: 'Alex Michaelides', category: 'Mystery', publication_year: 2019, availability: 'available'});
books.push({
    id: 4, book_title: '  Noli Me Tangere', author: 'Dr. Jose P. Rizal', category: 'Fiction', publication_year: 2020, availability: 'available'});
books.push({ 
    id: 5, book_title: 'Golden Scenery of Tomorrow', author: 'Gwy Saludes', category: 'Fiction', publication_year: 2018, availability: 'borrowed'}); 
books.push({
    id: 6, book_title: 'My Husband is a Mafia Boss', author: 'yanalovesyou', category: 'Fiction', publication_year: 2015, availability: 'available'});
books.push({
    id: 7, book_title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'Fiction', publication_year: 1925, availability: 'available'});

app.get('/Welcome-PSU', (req, res) => {
  res.send('Welcome to PSU-BC Library');
});

app.get('/', (req, res) => { 
    const student = { 
        name: 'Juan Dela Cruz', 
        course: 'BSIT', 
        year: 1 
    }; 
    res.render('index', { student }); 
}); 

app.get('/students/view', (req, res) => { 
res.render('students', { students }); 
}); 

app.get('/dashboard', (req, res) => {
    const student = students[0];

    res.render('dashboard', {
        student,
        students
    });
});

app.get( 
    '/books', 
    authenticateUser, 
    checkRole, 
    (req, res) => { 
        res.json(books); 
    } 
); 

app.get('/test-error', (req, res, next) => { 
next(new Error('Test Error')); 
});

app.get('/books/:id', (req, res) => {
    const bookId = req.params.id;
    const book = books.find(b => b.id === parseInt(bookId));
    if (!book) {
        return res.status(404).json({ error: 'Book not found' });
    }
    res.json(book);
}); 

app.get('/authors', (req, res) => {
    const authors = [...new Set(books.map(book => book.author))];
    res.json(authors);
});

app.get('/about', (req, res) => {
    res.json({ message: 'This is a simple book store app' });
});

app.get('/contact', (req, res) => {
    res.json({ email: 'contact@psu-bc.edu' });
});

app.post('/books', (req, res) => {
    const newBook = req.body;
    books.push(newBook);
    res.status(201).json({ message: 'Books data added successfully' });
} );    

app.put('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    const updatedBook = req.body;

    const index = books.findIndex(books => books.id === bookId);
    if (index !== -1) {
        books[index] = updatedBook;
        res.send({ message: 'Book updated successfully' });
    } else {
        res.status(404).send({ error: 'Book not found' });
    }
});

app.get('/books', (req, res) => {
    res.json(books);
});
    
app.delete('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    const index = books.findIndex(book => book.id === bookId);  
    if (index !== -1) {
        books.splice(index, 1);
        res.send({ message: 'Book deleted successfully' });
    } else {
        res.status(404).send({ error: 'Book not found' });
    }
}); 

app.use(errorHandler);
app.listen(port, () => {
    console.log(`Store App is running on http://localhost:${port}`);
});