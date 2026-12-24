const path = require('path');
const port = 8080;
const http = require('http');

const server = http.createServer((req,res) =>{
    if(req.url === "/")
        {
            res.writeHead(200,{'Content-Type': 'text/html'});
            res.end('Hello World');
        }

    else if(req.url === "/about")
            {
                res.writeHead(200,{'Content-Type': 'text/html'});
                res.end('About Page');
            }

    else if(req.url === "/contact-me")
        {
            res.writeHead(200,{'Content-Type': 'text/html'});
            res.end('Contact Me Page');
        }

    else
        {
            res.writeHead(404,{'Content-Type': 'text/html'});
            res.end('404 Page');
        }
    
})

server.listen(port,() => {console.log("Server running")})
