const express = require('express'); 
const router = express.Router(); 
const travelerController = require('../controllers/travel'); 

// Only use the function that actually exists 
router.get('/', travelerController.travel); 
module.exports = router;