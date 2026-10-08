# express 
Fast , unopinionated , minimalist framework for node.js
 # Steps 
 1. create project folder 
 2. create two folder ( frontend , backend ) in root (lab5)
 3. open terminal and reach to backend by 
 ```

 cd..
 cd lab5
 cd backend
 ```


 4. type `npm init -y`
 5. insstall nodemon `nom i nodemon -d`
 6. install express `npm i express`
 7. update backend / package.json
 -change type `type :"module"`
 -change script 
 ```

 script :{
    "start" : "node app.js"
    "dev": "nodemon prg1.js"

 }
 ```

 8. add `lab5/backend/node_modules` to .gitignore 
 9. create ` prg1.js` in backend 
 10. write the script below to start express server 

```
import express from "express ":
const app = express();

app.get ("/" , (req ,res)=>{
res.send ("Hello Express");

});

// this line must be last line 👇
app.listen(4444, ()=> console.log("prg1 is runnit at 4444"));
```
# static
 in express we can add any static html pages with the help of express.staticpin
 express support middleware , when we have to execute some function before server execution then we use middleware app.use always apply to insert any middleware .
 