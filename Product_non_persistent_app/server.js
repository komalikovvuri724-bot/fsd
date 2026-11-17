import express from 'express';

const app = express();

// Middleware
app.use(express.json());

// In-memory products array
const products = [];

// CREATE - Add a new product
app.post("/products", (req, res) => {
    const newProduct = req.body;

    products.push(newProduct);

    res.status(201).json({
        message: "Product created successfully",
        data: newProduct
    });
});

// READ - Get all products
app.get("/products", (req, res) => {
    res.status(200).json({
        message: "All products fetched successfully",
        data: products
    });
});

// READ - Get product by ID
app.get("/products/:id", (req, res) => {
    const productId = parseInt(req.params.id);

    const product = products.find(p => p.id === productId);

    if (product) {
        res.status(200).json({
            message: "Product details fetched successfully",
            data: product
        });
    } else {
        res.status(404).json({
            message: "Product not found"
        });
    }
});

// UPDATE - Update product by ID
app.put("/products/:id", (req, res) => {
    const productId = parseInt(req.params.id);

    const index = products.findIndex(p => p.id === productId);

    if (index !== -1) {
        const updatedProduct = {
            ...products[index],
            ...req.body,
            id: productId
        };

        products[index] = updatedProduct;

        res.status(200).json({
            message: "Product updated successfully",
            data: updatedProduct
        });
    } else {
        res.status(404).json({
            message: "Product not found"
        });
    }
});

// DELETE - Delete product by ID
app.delete("/products/:id", (req, res) => {
    const productId = parseInt(req.params.id);

    const index = products.findIndex(p => p.id === productId);

    if (index !== -1) {
        const deletedProduct = products.splice(index, 1);

        res.status(200).json({
            message: "Product deleted successfully",
            data: deletedProduct[0]
        });
    } else {
        res.status(404).json({
            message: "Product not found"
        });
    }
});

// Start server
app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});