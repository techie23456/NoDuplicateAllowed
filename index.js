
//image-finder-007.vercel.app
import express from 'express'
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express()

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

let longestWord = 0;
let noDulicateWordSentence;

 app.post('/api/submit', async(req,res)=>{ 

   const str = req.body.question

   const strArr = str.split(' ');

  let frequency = {}

   for(let ch of strArr){  
         frequency[ch] = 1   
    }
      let strArr1 = Object.keys(frequency)

    noDulicateWordSentence = strArr1.join(' ')



   res.send({received:noDulicateWordSentence})

})

app.listen(8000,()=>{

    console.log(">>>>>>>Server started at port 8000")

})
