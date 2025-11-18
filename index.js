import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", async (req, res) => {
  try {
    const response = await axios.get("https://bored-api.appbrewery.com/random");
    const result = response.data;
    
    res.render("index.ejs", { data: result,error:null });
  } catch (error) {
    console.error("Failed to make request:", error.message);
    res.render("index.ejs", {
      error: error.message,
    });
  }
});

app.post("/", async (req, res) => {
  try {
    const type=req.body.type
    const participants=req.body.participants
  

    const responsedata= await axios.get (`https://bored-api.appbrewery.com/filter?type=${type}&participants=${participants}`)
   
    console.log(responsedata.data.length)
    const randomdata=Math.floor(Math.random()*responsedata.data.length)
    let result=responsedata.data[randomdata]
    let error=null;
 if(responsedata.data.length===0){
  result=null;
  error="No matching activities"
 }
   
  
    res.render("index.ejs",{ data: result ,error:error})
    
  
  }
  
    
   catch (error) {
   console.error("No matching activities", error.message);
    res.render("index.ejs", {
      data:null,
      error: "No matching activities",
    });
    
  }
  
 

});


app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});
