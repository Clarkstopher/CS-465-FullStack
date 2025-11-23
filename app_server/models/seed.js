//Bring in the DB connection and the Trip schema
const mongoose = require('./db');
const Trip = require('./travlr');

//Read the seed data from json file
var fs = require('fs');
var trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

// delete any existing records, then insert the seed data
const seedDB = async () => {
    await Trip.deleteMany({});
    await Trip.insertMany(trips);
};

//close the DB connection when done
seedDB().then(async () => {
    await mongoose.connection.close();
    process.exit(0);
});