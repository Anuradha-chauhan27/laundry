const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    name: { type: String, required: true }, 
    number: { type: String, required: true },
    address: { type: String, required: true },
    service:{type:String,enum:["laundry",'dryclean','shoeclean',"leatherclean","curtainclean"]},
    status: {type: String,enum:['Pending','Approved','Rejected'],default: "Pending"}
});

module.exports = mongoose.model('Booking', bookingSchema);