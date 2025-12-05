import express, { Request, Response } from "express";

const app = express();

// route
app.get("/", (req: Request, res: Response) => {
  res.send("Server running...")
});

export default app;