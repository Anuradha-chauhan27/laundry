const mongoose = require('mongoose')
const server =  process.env.mongo_url
const ConnectDb = async ()=>{
    try{
        await mongoose.connect(server)
        console.log("Mongooes Connected Successfully")
    }
    catch(error){
        console.error("MongoDB Connection Failed",error)
        process.exit(1);
    }
}

module.exports = ConnectDb;