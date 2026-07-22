const express = require('express');
const { exec } = require('child_process');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Secure SDLC Demo Platform Active.');
});

// ⚠️ SECURITY FLAW: Vulnerable to Command Injection (Semgrep SAST will catch this)
app.get('/network-ping', (req, res) => {
    const targetHost = req.query.host;
    
    // Unsanitized user input passed directly to system shell execution
    exec(`ping -n 3 ${targetHost}`, (err, stdout, stderr) => {
        if (err) {
            return res.status(500).send(`Error execution: ${err.message}`);
        }
        res.send(`<pre>${stdout}</pre>`);
    });
});

app.listen(PORT, () => {
    console.log(`Application successfully listening on port ${PORT}`);
});