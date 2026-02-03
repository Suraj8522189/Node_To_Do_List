var http = require("http");
http.createServer(function(req,res){
var fs = require("fs")
var url  = require("url");


    // Home Page
   let q = url.parse(req.url, true).query
    if(req.url==="/"){
       fs.readFile("list.html","utf8",(err,html)=>{
           if (err) {
                res.end("HTML not found");
                return;
            }
            
        fs.readFile("data.csv", "utf8", (err, data) => {
            let lines = data.split("\n").filter(Boolean);
            let output=""

            lines.forEach((line,index)=>{
                output +=`
                <input type="checkbox" name="del" value="${index}">${line}
                `;
            })
                let page = html.replace("{{DATA}}", output);
                res.writeHead(200, { "Content-Type": "text/html" });
                res.write(page);
                res.end();
            });
      
      }) 
    }


    // Image 

       else if (req.url === "/bg.jpg") {
            fs.readFile("bg.jpg", function (err, data) {
                if (err) {
                    res.writeHead(404);
                    res.end();
                } else {
                    res.writeHead(200, { "Content-Type": "image/jpeg" });
                    res.end(data);
                }
            });
        }

    //  task add
    else if(req.url.startsWith("/add")){
       
        let task = q.task;
        let date = q.date;
        let dis  = q.dis;
         let json ={
            Task: task,
            Date: date,
            Discription: dis
        };
        if(!task || !date){
        res.write("Please fill Task and date")
        res.end();
            return;
        }else{
      
         fs.appendFile("data.csv",JSON.stringify(json)+"\n", (err) => {
           res.writeHead(302, { Location: "/" });
            res.end()

});
      
 }
}



    // delete
else if(req.url.startsWith("/delete")){

    let del = q.del;

    fs.readFile("data.csv","utf8",(err,data)=>{

        let lines = data.split("\n").filter(Boolean);

        if(Array.isArray(del)){

            del = del.map(Number);
        }  
        else{
             del = [Number(del)];
        }
        lines  = lines.filter((_,i)=>!del.includes(i));

              fs.writeFile("data.csv", lines.join("\n") + "\n", () => {
                res.writeHead(302, { Location: "/" });
                res.end();
            });
    })
}
else{
    res.end("page not Found");
}
    
}).listen(4040, ()=>{
    console.log("Server running at http://localhost:4040");
});






  // if (!task || !date) {
    //     res.end("Task aur Date required hai");
    //     return;
    // }