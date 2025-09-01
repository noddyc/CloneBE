import express, {Request, Response } from "express";
import dotenv from "dotenv";

const envFile = `.env.${process.env.NODE_ENV || "dev"}`;
const result = dotenv.config({ path: envFile });

if (result.error) {
  console.warn(`Failed to load ${envFile} file`);
}

const PORT = parseInt(process.env.PORT || "4000", 10);
const app = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
