const express = require('express');
const fileUpload = require('express-fileupload');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(fileUpload());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.post('/process-cv', async (req, res) => {
    const { text } = req.body;
    const processed = text ? text.toUpperCase() : 'No CV provided';
    res.json({ processedText: processed });
});

app.post('/pay', (req, res) => {
    res.json({ status: 'payment endpoint ready' });
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));