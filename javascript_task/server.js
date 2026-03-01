import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();

app.use(cors());
app.use(express.json());

function sayHello() {
  console.log("Hello from the server!");
  console.log("This is a simple Express server.");
}


const PORT = 3000;

app.get("/", (req, res) => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const filePath = path.join(__dirname, 'Data', 'count.txt');

  let count = 0;
  if (fs.existsSync(filePath)) {
    const raw = fs.readFileSync(filePath, 'utf8').trim();
    const parsed = Number.parseInt(raw, 10);
    count = Number.isFinite(parsed) ? parsed : 0;
  }

  count++;
  fs.writeFileSync(filePath, count.toString());

  res.send(`Visit count: ${count}`);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get('/api/getData/:id', (req, res) => {
  const { id } = req.params;
  res.json({ message: `Hello from the server! ID: ${id}` });
});

app.post('/api/postData', (req, res) => {
  const data = req.body;
  res.json({ message: 'Data received successfully!', receivedData: data });
});

