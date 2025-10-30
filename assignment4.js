const express = require("express");
const app = express();
app.use(express.json());
const fs = require("fs");

app.use("/js", express.static("./public/js"));
app.use("/css", express.static("./public/css"));
app.use("/img", express.static("./public/img"));
app.use("/fonts", express.static("./public/fonts"));

app.get("/", function (req, res) {
    //console.log(process.env);
    // retrieve and send an HTML document from the file system
    let doc = fs.readFileSync("./app/html/index.html", "utf8");
    res.send(doc);
    console.log(doc);
});

app.get("/hello", function(req, res) {
    res.send("hello!!!");
})

app.use(function(req, res, next) {
    res.status(404).send("Page not found");
})

let port = 8000;
app.listen(port, function () {
    console.log("Example app listening on port " + port + "!");
});