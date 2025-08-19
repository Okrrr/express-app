const express = require('express'); //import module
const app = express(); //create an instance of express

const port = 3000; // defines port number

// routing - defines routes for the application -  Routes indicate how the application responds to client requests for specific urls
app.get('/', (req, res) => {
  res.send('Hello World! From your express server, ROOT URL/ROUTE'); // send a response to a client
});
app.get('/about', (req, res) => { // define a route for the about page/url
  res.send('This is the about page'); // send a response to a client
});

app.get("/users", (req, res) => {
  res.send("This is a list of users"); // send a response to a client
});

//express provides functions to handle different HTTP methods like GET, POST, PUT, DELETE, etc
app.get('/login', (req, res) => {
  res.send('This is the login page');
});
app.post('/login', (req, res) => {
    //handle login logic here - password validation, session management
  res.send('Login successful');//send a response to a client
});

//last route to handle any unmatched routes 
app.use((req, res) => {
    //define a catch-all route for any other url
  res.status(404).send('Page not found');// send a 404 response if the url does not match any defined routes

});

// start the server and listen on the specified port
app.listen(port, () => { //listen for incoming requests on the specified port
  console.log(`Server is running on http://localhost:${port}`);//log a message to the console
});