const express = require("express");
const cors = require("cors");
require('dotenv').config()
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const app = express();
const port = process.env.PORT || 3000;

// middleware
app.use(cors());
app.use(express.json());

// X3cgkmphWSRXb0lA
// smartDealsDB

const uri =
  `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.44eko0u.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

app.get("/", (req, res) => {
  res.send("Hello Smart Deals");
});

async function run() {
  try {
    await client.connect();
    const smartDealsDB = client.db("smartDeals");
    const productsCollection = smartDealsDB.collection("products");

    const bidsCollection=smartDealsDB.collection("bids")
    const usersCollection=smartDealsDB.collection('users')

    // users api
    app.post('/users',async(req,res)=>{
      const newUser=req.body;
      const result=await usersCollection.insertOne(newUser)
      res.send(result)
    })

    // products api

    app.get("/products", async (req, res) => {

      // const projectfields={title:1,name:1,price:1}
      // const cursor = productsCollection.find().sort({price_min:-1}).limit(5).skip(2).project(projectfields);
      // const title=req.query;
      // console.log(title)
      // const cursor=productsCollection.find(title)
      const cursor=productsCollection.find()
      const result = await cursor.toArray();
      res.send(result);
    });

    app.get("/products/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: id };
      const result = await productsCollection.findOne(query);
      res.send(result);
    });
    app.get('/latest-product',async(req,res)=>{
      const cursor=productsCollection.find().sort({created_at:-1}).limit(6)
      const result=await cursor.toArray();
      res.send(result)
    })

    app.post("/products", async (req, res) => {
      const newProduct = req.body;
      const result = await productsCollection.insertOne(newProduct);
      res.send(result);
    });

    app.patch("/products/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: id };
      const updatedProduct = req.body;
      const update = {
        $set: updatedProduct,
      };
      const option = {};
      const result = await productsCollection.updateOne(query, update, option);
      res.send(result);
    });

    app.delete("/products/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: id };
      const result = await productsCollection.deleteOne(query);
      res.send(result);
    });


    // bids api
    app.get('/bids',async(req,res)=>{
      const cursor=bidsCollection.find();
      const result=await cursor.toArray();
      res.send(result)
    })


    app.get('/bids/:id',async(req,res)=>{
      const id =req.params.id;
      const query={_id:id}
      const result=await bidsCollection.findOne(query)
      res.send(result)
    })
    app.get('/mybids',async(req,res)=>{
      const email=req.query.email;
      const query={}
      if(email){
        query.buyer_email=email
      }
      const cursor=bidsCollection.find(query)
      const result=await cursor.toArray();
      res.send(result)
    })

    app.get('/product/bids/:productId',async(req,res)=>{
        const productId=req.params.productId;
        const query={product:productId}
        const cursor=bidsCollection.find(query)
        const result=await cursor.toArray()
        res.send(result)
    })


    app.post('/bids',async(req,res)=>{
      const newBid=req.body;
      const result=await bidsCollection.insertOne(newBid)
      res.send(result)
    })

    app.patch('/bids/:id',async(req,res)=>{
      const id =req.params.id;
      const query={_id:id}
      const updatedBid=req.body;
      const update={
        $set:updatedBid
      }
      const option={};
      const result=await bidsCollection.updateOne(query,update,option)
      res.send(result)
    })

    app.delete('/bids/:id',async(req,res)=>{
      const id =req.params.id;
      const query={_id:new ObjectId(id)}
      const result=await bidsCollection.deleteOne(query)
      res.send(result)
    })

    await client.db("admin").command({ ping: 1 });
    console.log("MongoDB successfully connected");
  } finally {
  }
}

run().catch(console.dir);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
