import express from "express"
import path from "path "
import { fileURLTopath} from "node:url";

const app = express ();

const filename= fileURLTopath (import.meta.url)
const dirname = path.dirname(filename)

app.get("/" , (req , res )=>  {
 res.sendFile( path.join(dirname , "pages" , "product.hrml"));
});

app.get("/ contact" , (req , res )=> {
    res.sendFile(path.join(dirname , "pages", "contact.html"));

});

// thid route must be last 👇
 
app.use((req , res )=> {
    res.status(404).send("<h1>page not found ");
});


app.listen (4444,() =>console.log ("prg2 is running at 4444"));