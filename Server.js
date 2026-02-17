const http = require('http');
const fs = require('fs');
const server = http.createServer((req, res)=>{
    console.log(req.url);
    let path ='./docs/';
    if(req.url === '/'){
        path += 'about.html';
    }
     else if(req.url === '/contact'){
        path += 'contact.html';
    }
    else if(req.url === '/project'){
        path += 'project.html';
    }
    else if(req.url === '/home'){
        path += 'home.html';

    }
    // console.log("Requrest made");
    // req
    // console.log(req.url); 
    // console.log(req.method);

    // response
    // res.setHeader('content-type', 'text/html');
    // res.write("<h1>Hello world</h1>");
    // res.end();
    res.setHeader('content-type', 'text/html');
    fs.readFile(path, (err, data)=>{
        if(err){
            console.log(err.message);
            res.end();
        } else {
            res.write(data);
            res.end();
        }
    })
    


});
server.listen(4000, 'localhost',()=>{
    console.log("server is listening on port 4000");
})