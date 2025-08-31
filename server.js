// server.js
const express = require("express")
const { PythonShell } = require("python-shell")
const app = express()
const port = 3000

app.use(express.json())

app.post("/compute", async (req, res) => {
    const { latex } = req.body

    if (!latex) {
        return res.status(400).json({ error: "No LaTeX string provided." })
    }

    const options = {
        mode: "text",
        pythonOptions: ["-u"], // unbuffered stdout
        args: [latex],
    }

    try {
        const results = await PythonShell.run("compute.py", options)
        res.json({ result: results[0] })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.listen(port, () => {
    console.log(`Compute server listening at http://localhost:${port}`)
})
