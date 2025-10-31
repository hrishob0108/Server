// const mongoose = require("mongoose");
// const registrationSchema = new mongoose.Schema({
//     teamName:String,
//     leadName:String,
//     leadEmail:String,
//     accomdation:String,
//     hostelName:String,
//     roomNumber:String,
//     member:Array
// });
// module.exports = mongoose.model("Registration",registrationSchema);

const mongoose = require("mongoose");
const registrationSchema = new mongoose.Schema({
    teamName: String,
    leadName : String,      
    leadEmail : String,
    accomdation : String,
    hostelName : String,
    roomNumber : String,
    members : Array
});
module.exports = mongoose.model("Registration",registrationSchema);