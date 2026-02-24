const {MongoClient} = require ('mongodb');
url ="mongodb+srv://****************************************";
const client = new MongoClient (url);

const main = async() => {

  await client.connect(); 

  console.log ('connected successfully');

  const db = client.db ('codeZone') ;
const collection =db.collection ('courses');

await collection.insertOne({
  title: "c++",
  price: 2000
});

const data= await collection.find().toArray();
console.log("Data ", data);

}
main ();