const http = require("http");
const fs = require("fs");
let port = 5000;

const myserver1 = http.createServer((req, res) => {
    if (req.url === "/favicon.ico") {
        res.end();
        return;
    }


    const log = `${new Date().toISOString()} - ${req.url} - ${req.method} - request received\n`;
    fs.appendFile("Info.txt", log, (err) => {
        if (err) {
            console.log("Error while writing log:", err);
        }
    });

    switch (req.url) {
        case "/":
            res.end("Welcome to home page 1");
            break;

        case "/Home":
            res.end("Welcome to home page 2");
            break;

        case "/Contact":
            res.end("Welcome to Contact page");
            break;

        case "/About":
            res.end("Welcome to About page");
            break;

        case "/Product":
            res.end("Welcome to Product page");
            break;





        default:
            res.end("404: Page not found");
            break;
    }
});

myserver1.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
