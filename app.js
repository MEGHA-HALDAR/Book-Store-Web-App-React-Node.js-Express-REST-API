//loading the express lib.
const express = require('express');
//loading the cors lib.
const cors = require('cors');

//defining the host of the server.
const host = '127.0.0.1';
//defining the port number.
const port = 3000;

//create an instance of express server.
const app = express();
app.use(cors());

//enable POST Requests
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Default route
app.get("/", (req, res) => {
    res.send("<h1>Welcome to Express Server</h1>");
});

// Import Book Router
const bookRouter = require("./routes/book.route");
app.use("/api/books", bookRouter);

//binding the server with host and port.
app.listen(port, host, () => {
    console.log(`Express server has started at http://${host}:${port}/`);
});
