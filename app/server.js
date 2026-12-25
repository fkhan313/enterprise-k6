
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'UP',
        service: 'enterprise-api'
    });
});

app.listen(PORT, '127.0.0.1', () => {
    console.log(
        `Enterprise API running at http://127.0.0.1:${PORT}`
    );
});
