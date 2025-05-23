require('dotenv').config()
const express = require('express');
var cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;
            //MIDDLEWARE
app.use(cors());
app.use(express.json())
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.taikvqz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    //  await client.connect();
            //create the db;
    const roommateCollection = client.db("roommateDB").collection("roommates");
                    //get by limit
    app.get("/roommates/limit", async(req,res)=>{
        const result =await roommateCollection.find({availability: "available"}).limit(6).toArray();
        res.send(result);
    })
    //       //get all data
      app.get("/roommates", async(req,res)=>{
      const result =await roommateCollection.find().toArray();
      res.send(result);
    })
              // get data by id
    app.get("/roommates/:id", async(req,res)=>{
      // id pawar jonno const id = req.params.id  o lekha jay;
    const {id} = req.params;
    const query ={_id: new ObjectId(id)};
    const result = await roommateCollection.findOne(query);
    res.send(result);
    })
                //post
    app.post("/roommates", async(req,res)=>{
        const roomMateData = req.body;
            // cmd te dekhte parbo data gula
        // console.log(req.body);
                //client er console e dekhte parbo data gula
        // res.send(req.body);
        const result = await roommateCollection.insertOne(roomMateData);
        res.send(result);
    })
            //update (PUT) 
    app.put("/roommates/:id",async(req,res)=>{
      const id = req.params.id;
      const filter = {_id: new ObjectId(id)};
          // optins are optional here
      const options = { upsert: true };
      const updateRoommateData = req.body;
      console.log(updateRoommateData);
      const updateDoc = {
        $set: updateRoommateData,
      }
      const result = await roommateCollection.updateOne(filter, updateDoc, options);
      res.send(result);
    })
            //update (PATCH) --LIKE COUNT
    app.patch("/roommates/:id",async(req,res)=>{
        const id = req.params.id;
        const filter = {_id: new ObjectId(id)};
            // optins are mandatory here
        const options = { upsert: true };
        const updateDoc = {
          $inc: {
            likeCount: 1
          }
        }
        const result = await roommateCollection.updateOne(filter, updateDoc, options);
        res.send(result);
    })
          // delete
    app.delete("/roommates/:id", async(req,res)=>{
      const id = req.params.id;
      const query = {_id: new ObjectId(id)};
      const result = await roommateCollection.deleteOne(query);
      res.send(result);
    })
    // Send a ping to confirm a successful connection
    // await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req,res)=>{
    res.send("room mate server is running")
})
app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})