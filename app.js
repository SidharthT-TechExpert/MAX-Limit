import express from "express"
import fs from 'fs'
import { writeFile } from "./Promise.js";

let port = 3000;

const app = express();

app.use(express.json());
app.use(express.urlencoded({entended:true}));


app.get('/create', (req, res) => {
    const { name, data } = req.query;
    fs.writeFile(`${name}.js`, `${data}`, (err) => {
        if (err) {
            console.log(err);
            return;
        }
        console.log(`${name} File created successfully`)
    })
})

app.get('/promises/:type', (req, res) => {
    const { type } = req.params;
    const { text } = req.query;
    
    writeFile('Result.js', text, type === `true`).then((result) => {
        res.send(result);
    }).catch((err) => {
        res.send(err);
    })
})


app.listen(port, () => {
    console.log(`http://localhost:${port}`)
})

export default app; 