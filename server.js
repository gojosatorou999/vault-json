const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs-extra');
const path = require('path');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3000;
const STORAGE_DIR = path.join(__dirname, 'data');
const SIZE_LIMIT = 1 * 1024 * 1024; // 1MB

// Middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json({ limit: '2mb' })); // Allow slightly more for metadata
app.use(express.static('public'));

// Ensure storage directory exists
if (!fs.existsSync(STORAGE_DIR)) {
    fs.mkdirSync(STORAGE_DIR);
}

/**
 * @api {post} /api/store Store JSON data
 */
app.post('/api/store', async (req, res) => {
    try {
        const jsonData = req.body;

        // Basic validation: Check if empty
        if (!jsonData || Object.keys(jsonData).length === 0) {
            return res.status(400).json({ error: 'Empty JSON data provided.' });
        }

        // Size validation
        const dataStr = JSON.stringify(jsonData);
        if (dataStr.length > SIZE_LIMIT) {
            return res.status(413).json({ error: `Data size exceeds limit of 1MB.` });
        }

        const id = uuidv4();
        const filePath = path.join(STORAGE_DIR, `${id}.json`);

        await fs.writeFile(filePath, dataStr);

        res.status(201).json({
            id,
            status: 'success',
            message: 'Data stored successfully.'
        });
    } catch (error) {
        console.error('Storage error:', error);
        res.status(500).json({ error: 'Failed to store data.' });
    }
});

/**
 * @api {get} /api/retrieve/:id Retrieve JSON data
 */
app.get('/api/retrieve/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const filePath = path.join(STORAGE_DIR, `${id}.json`);

        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ error: 'Data not found.' });
        }

        const data = await fs.readFile(filePath, 'utf8');
        res.json(JSON.parse(data));
    } catch (error) {
        console.error('Retrieval error:', error);
        res.status(500).json({ error: 'Failed to retrieve data.' });
    }
});

app.listen(PORT, () => {
    console.log(`JSON Storage Service running at http://localhost:${PORT}`);
});
