const express = require('express');
const path = require('path');
const hbs = require('express-handlebars');
const travelerRouter = require('./app_server/routes/traveler');

const app = express();

//Register Handlebars engine
app.engine('hbs', hbs.engine({
  extname: 'hbs',
  defaultLayout: 'layout',
  layoutsDir: path.join(__dirname, 'app_server', 'views')
}));

//Set view engine and views directory
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'app_server', 'views'));

//Serve static files
app.use(express.static(path.join(__dirname, 'public')));

//Use routes
app.use('/', travelerRouter);

//Start server
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});