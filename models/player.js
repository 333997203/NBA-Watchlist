const { default: mongoose, Collection } = require("mongoose");
//This defines the structure of an NBA players document
let playerModel = mongoose.Schema({
    playername: String,
    team:String,
    position:String,
    jerseynumber:String,
    pointspergame:Number
},
{
    collection:"players"
});
module.exports=mongoose.model('Player',playerModel);

