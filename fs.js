import fs from 'fs';

// console.log("fs")


fs.writeFile('text.txt','Hello Sidharth',(err)=>{
    if(err){
        console.log(err);
        return;
    };
    console.log("File created successfully!");
});

fs.appendFile('text.txt','\nHello Sidharth',(err)=>{
    if(err){
        console.log(err);
        return;
    };
    console.log("File created successfully!");
});