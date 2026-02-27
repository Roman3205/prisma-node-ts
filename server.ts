import express from "express";
const app = express();
const port = process.env.PORT || 3500;

app.listen(port, () => console.log(`Server is running on port ${port}`));

app.use(express.json());

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

app.get("/", async (req: any, res: any, next: any) => {
  try {
    const posts = await prisma.post.findMany({});

    return res.send(posts);
  } catch (error: any) {
    next(error);
  }
});

app.post("/create", async (req: any, res: any, next: any) => {
  try {
    const post = await prisma.post.create({
      data: {
        title: "Hello",
      },
    });

    res.send("Post has been created").status(201);
  } catch (error: any) {
    next(error);
  }
});

// main().catch(async (e) => {
//     console.error(e)

// }).finally(async() => {
//     await prisma.$disconnect()
// })
