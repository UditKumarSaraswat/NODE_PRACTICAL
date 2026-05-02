const express = require("express");
const mongoose = require("mongoose");
const shortid = require("shortid");

const PORT = 3000;

const app = express();
app.use(express.json());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/urlDB")
.then(() => console.log("DB Connected"))
.catch(err => console.log(err));

// Schema
const Url = mongoose.model("Url", {
  original: String,
  short: String
});

// Create short URL
app.post("/short", async (req, res) => {
  const code = shortid.generate();
  const url = await Url.create({
    original: req.body.url,
    short: code
  });
  res.json({ shortUrl: `http://localhost:3000/${url.short}` });
});

// Redirect
app.get("/:code", async (req, res) => {
  const url = await Url.findOne({ short: req.params.code });
  if (url) return res.redirect(url.original);
  res.send("Not found");
});

// Start server
app.listen(PORT,() =>{
    console.log(`server runnint at http://localhost:${PORT}`);
}) ;