import express from "express"
import fs from 'fs'
let port = 3000;

const app = express();


app.get('/create', (req, res) => {
    const { name ,data } = req.query;
    fs.writeFile(`${name}.js`, `${data}` ,(err) => {
        if (err) {
            console.log(err);
            return;
        }
        console.log(`${name} File created successfully`)
    })
})


app.listen(port, () => {
    console.log(`http:\\localhost:${port}`)
})

export default app; 