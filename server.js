const express = require("express");
const cors = require("cors");
const fs = require("fs");
const { exec } = require("child_process");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.post("/run", (req, res) => {

    const code = req.body.code;

    // Class name detect karo
    const match = code.match(/public\s+class\s+(\w+)/);

    if (!match) {
        return res.json({
            output: "Error: No public class found."
        });
    }

    const className = match[1];

    const fileName = `${className}.java`;

    // Java file create karo
    fs.writeFileSync(fileName, code);

    // Compile + Run
    exec(`javac ${fileName} && java ${className}`, (error, stdout, stderr) => {

        if (error) {
            return res.json({
                output: stderr || error.message
            });
        }

        res.json({
            output: stdout
        });

    });

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});