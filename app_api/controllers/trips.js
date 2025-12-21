const mongoose = require('mongoose'); 
const Trip = mongoose.model('trips'); 

mongoose.model('trips');
// GET all trips 
const tripsList = async (req, res) => { 
    try { 
        const trips = await Trip.find({}).exec(); 
        return res.status(200).json(trips);
    } catch (err) { 
        return res.status(500).json(err); 
    }
 }; 
 
 // GET a single trip by code 
 const tripsFindByCode = async (req, res) => { 
    try { 
        const trip = await Trip.findOne({ code: req.params.tripCode }).exec(); 
        if (!trip) { 
            return res.status(404).json({ message: "Trip not found" }); 
        } 
        return res.status(200).json(trip); 
    } catch (err) { 
        return res.status(500).json(err); 
    } 
}; 

const tripsAddTrip = async (req, res) => {
    const newTrip = new Trip({
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
    });

    const q = await newTrip.save();

        if (!q) {
            return res
                .status(400)
                .json({ message: "Error saving trip" });
        } else {
            return res
                .status(201)
                .json(q);
        }
        console.log(q);
};

const tripsUpdateTrip = async (req, res) => {
    console.log(req.params);
    console.log(req.body);
    
    const q = await Trip
        .findOneAndUpdate(
            { 'code': req.params.tripCode },
            {
                code: req.body.code,
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            },
        )
        .exec();

        if (!q) 
        {
            return res
                .status(400)
                .json({ message: "Error updating trip" });
        } else {
            return res
                .status(200)
                .json(q);
        }
    };

module.exports = { 
    tripsList, 
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip
};