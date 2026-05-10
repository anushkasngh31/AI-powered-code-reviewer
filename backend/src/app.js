const express= require('express');
const aiRoutes= require('./routes/ai.routes');
//Creates a new instance of server
const app= express();

//Defines a route for the root URL ('/') that sends a "Hello World!" response when accessed
app.get('/', (req, res) => {
    res.send('Project: AI Powered Code Reviewer');
});

//Mounts the aiRoutes on the '/ai' path, meaning that any requests to '/ai/*' will be handled by the routes defined in aiRoutes
app.use('/ai', aiRoutes);

//Exports the Express application instance 
module.exports= app;