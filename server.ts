import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock data for "functioning" features
  const courses = [
    {
      id: "1",
      title: "Introduction to Computer Science",
      instructor: "Dr. Sharma",
      description: "Learn the fundamentals of programming and algorithms.",
      thumbnail: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
      content: [
        { id: "v1", title: "Binary and Logic Gates", duration: "12:45", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" },
        { id: "v2", title: "C Programming Basics", duration: "15:20", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" },
      ]
    },
    {
      id: "2",
      title: "Advanced Engineering Mathematics",
      instructor: "Prof. Gupta",
      description: "Complex analysis, vector calculus, and linear algebra for engineers.",
      thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800",
      content: [
        { id: "v3", title: "Fourier Series", duration: "18:10", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" },
      ]
    }
  ];

  const schedule = [
    { id: "s1", title: "Live CS Class", time: "10:00 AM", date: "2026-04-24", instructor: "Dr. Sharma", type: "Live" },
    { id: "s2", title: "Math Workshop", time: "02:00 PM", date: "2026-04-24", instructor: "Prof. Gupta", type: "Workshop" }
  ];

  // API Routes
  app.get("/api/courses", (req, res) => {
    res.json(courses);
  });

  app.get("/api/schedule", (req, res) => {
    res.json(schedule);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
