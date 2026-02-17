const { globalError, ClientError } = require("shokhijakhon-error-handler");
const mongoose = require("mongoose");
async function dbConnection() {
    try {
        await mongoose.connect(process.env.dbUri);
        console.log(`DB successfully connected`);
        
        
    } catch (error) {
        console.log(`DB connection error: ${error.message}`);
        throw new ClientError(`DB connection error: ${error.message}`)
        
       
        
    }
    
}

module.exports = dbConnection