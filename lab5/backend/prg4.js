import express ,{response } from "express";

import { products } from "./data.js";

const app = express();
app.get("/api/products", (req, res)=> {
  let sortedProducts = products.map
    (({ name, image, price, id }) => ({name, image, price, id}));

    let sorted Products = products.map(
      ({decription , reviews , ...rest}) => rest , );
    

res.status(200) . json({count:sortedProducts.length, data:sortedProducts})});

// get all details of particular products 
app.get("/api/products/:pid" , (req , res ) => {
  const {pid} = req.params;
  const item = Products.find((p) => p.id == Number (pid));
  if(!item){
    res.status(200).json({msg : `Product with id `})
  }
})

app.use((req, res) => {
  res.status(404).send("<h1> page not found <h1/>");
});

app.listen(4444, () => console.log("prg 4 is running on port 4444"));
