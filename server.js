import "dotenv/config";
import express from "express";
import { MongoClient } from "mongodb";

const app = express();
const port = 7050;

const client = new MongoClient(process.env.MONGO_URI);

app.get("/", async (req, res) => {
  try {
    await client.connect();
    res
      .status(200)
      .json({ message: "Successfully connected to the database!" });
  } catch (e) {
    res.status(500).json({ message: "Failed to connect to the database." });
  }
});

app.listen(port, () => console.log("Listening on port: " + port));
