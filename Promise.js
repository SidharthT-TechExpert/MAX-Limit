
import fs from 'fs';

export function writeFile(file, text, type = true) {
    console.log(file, text, type)

    return new Promise((resolve, reject) => {
        if (type) {
            fs.writeFileSync(file, text, (err) => {
                if (err) {
                    reject(err);
                    return;
                }
            });
            resolve("Promise resolved successfully!")
        } else {
            fs.writeFileSync(file, 'promise rejected', (err) => {
                if (err) {
                    reject(err);
                }
            })
            reject('Promise rejected')
        }

    });
}





