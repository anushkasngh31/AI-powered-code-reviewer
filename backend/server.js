//Importing the dotenv package to load environment variables from a .env file
require('dotenv').config();

//Importing the Express application from app.js
const app= require('./src/app');

//Starts server on port 3000
app.listen(3000, () => {
    //This callback function will be executed once the server starts successfully
    console.log('Server is running on port 3000');
});