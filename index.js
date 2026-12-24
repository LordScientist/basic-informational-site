const fs = require('fs');
const port = 8080;
const http = require('http');

const server = http.createServer((req,res) =>{

    function readFile(file,statusCode = 200){
    fs.readFile(file,(err,data) =>{
        if(err)
            {
               res.writeHead(500,{'Content-Type':'text/plain'});
                res.end('Something went wrong');
                return; 
            }

            res.writeHead(statusCode,{'Content-Type': 'text/html'});
            res.end(data);  
    })
    }

    if(req.url === "/")
        {
         readFile("index.html");   
        }

    else if(req.url === "/about")
            {
                readFile("about.html");                
            }

    else if(req.url === "/contact-me")
        {
            readFile("contact-me.html");
        }

    else
        {
            readFile("404.html",404);
        }
    
})

server.listen(port,() => {console.log("Server running")});

