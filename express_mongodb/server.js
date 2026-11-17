
import express from "express";
import { MongoClient, ObjectId } from "mongodb";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Debugging middleware
app.use((req, res, next) => {
  console.log("REQUEST METHOD:", req.method);
  console.log("REQUEST URL:", req.originalUrl);
  next();
});

// MongoDB connection
const MONGO_URL =
  "mongodb://admin:admin@127.0.0.1:27018/?authSource=admin";

const client = new MongoClient(MONGO_URL);

let db;

async function startServer() {
  try {
    await client.connect();

    console.log("Connected to MongoDB");

    db = client.db("books");

    const PORT = 7000;

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });

  } catch (err) {
    console.error("MongoDB connection failed:", err);
    process.exit(1);
  }
}

// CREATE - POST
app.post("/api/v1/books", async (req, res, next) => {
  try {
    const book = req.body;

    const result = await db.collection("books").insertOne(book);

    res.status(201).json({
      message: "Book created successfully",
      data: {
        _id: result.insertedId,
        ...book
      }
    });
  } catch (err) {
    next(err);
  }
});

// READ ALL - GET
app.get("/api/v1/books", async (req, res, next) => {
  try {
    const { category } = req.query;

    const query = category ? { category } : {};

    const books = await db.collection("books")
      .find(query)
      .toArray();

    res.status(200).json({
      message: "Books retrieved successfully",
      data: books
    });
  } catch (err) {
    next(err);
  }
});

// READ ONE - GET
app.get("/api/v1/books/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid book ID"
      });
    }

    const book = await db.collection("books").findOne({
      _id: new ObjectId(id)
    });

    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.status(200).json({
      message: "Book retrieved successfully",
      data: book
    });
  } catch (err) {
    next(err);
  }
});

// UPDATE - PUT
app.put("/api/v1/books/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid book ID"
      });
    }

    const result = await db.collection("books").updateOne(
      { _id: new ObjectId(id) },
      { $set: req.body }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.status(200).json({
      message: "Book updated successfully"
    });
  } catch (err) {
    next(err);
  }
});

// DELETE
app.delete("/api/v1/books/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid book ID"
      });
    }

    const result = await db.collection("books").deleteOne({
      _id: new ObjectId(id)
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.status(200).json({
      message: "Book deleted successfully"
    });
  } catch (err) {
    next(err);
  }
});

// Route not found
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
    method: req.method,
    url: req.originalUrl
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    message: err.message || "Internal server error"
  });
});

// Start server
startServer();
