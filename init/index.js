const mongoose = require("mongoose")

const List = require("../model/listing.js")
const inidb = require("./data.js")



main().then((res)=>{
    console.log("data base connected")
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wand');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

const initDb =async()=>{
 await List.deleteMany({})
 await List.insertMany(inidb.data)
 console.log("data was insert");
 
}

initDb();