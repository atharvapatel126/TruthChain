const express = require('express');
const cors = require('cors');
const multer = require('multer');

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: 'uploads/' });

// Mock IPFS Upload Endpoint
app.post('/upload', upload.single('file'), (req, res) => {
    // In a real scenario, we would upload to Pinata/web3.storage here
    // For now, we return a mock IPFS hash
    const mockHash = "Qm" + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    res.json({ ipfsHash: mockHash, message: "Mock upload successful" });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
