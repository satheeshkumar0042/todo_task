const mongoose =require('mongoose')

const connectDb = async()=>{   
   await mongoose.connect(
    "mongodb://localhost:27017/todotask"
    )
 console.log('MongoDb connected');
};

module.exports = connectDb;