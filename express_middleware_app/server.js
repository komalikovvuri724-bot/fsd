
import express from "express";
import cors from "cors";
import morgan from "morgan";
import fs from "fs";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

const logger = (req, res, next) => {
    const start = Date.now();

    res.on("finish", () => {
        const period = Date.now() - start;

        const log = `${req.method} ${req.originalUrl} ${res.statusCode} ${period} ms\n`;

        fs.appendFile("./server.log", log, (err) => {
            if (err) {
                console.error(err);
            }
        });
    });

    next();
};

app.use(logger);

const patients = [];

const validate = (req, res, next) => {
    if (
        !req.body ||
        Object.keys(req.body).length === 0
    ) {
        const err = new Error("Patient details missing");
        err.statusCode = 400;
        return next(err);
    }

    next();
};

// Create patient
app.post("/api/v1/patients", validate, (req, res) => {
    const patient = {
        id: Date.now().toString(),
        ...req.body
    };

    patients.push(patient);

    res.status(201).send({
        message: "Patient created successfully",
        data: patient
    });
});

// Get all patients
app.get("/api/v1/patients", (req, res) => {
    const { gender } = req.query;

    if (gender) {
        const filtered = patients.filter(
            p => p.gender === gender
        );

        return res.status(200).send({
            message: `Patients in gender ${gender} fetched successfully`,
            data: filtered
        });
    }

    res.status(200).send({
        message: "All Patients fetched successfully",
        data: patients
    });
});

// Get patient by ID
app.get("/api/v1/patients/:id", (req, res) => {
    const id = req.params.id;

    const patient = patients.find(p => p.id === id);

    if (!patient) {
        return res.status(404).send({
            message: "Patient not found"
        });
    }

    res.status(200).send({
        message: `Patient with ${id} fetched successfully`,
        data: patient
    });
});

// Update patient
app.put("/api/v1/patients/:id", (req, res) => {
    const id = req.params.id;

    const index = patients.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).send({
            message: "Patient not found"
        });
    }

    patients[index] = {
        ...patients[index],
        ...req.body,
        id
    };

    res.status(200).send({
        message: "Patient updated successfully",
        data: patients[index]
    });
});

// Delete patient
app.delete("/api/v1/patients/:id", (req, res) => {
    const id = req.params.id;

    const index = patients.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).send({
            message: "Patient not found"
        });
    }

    patients.splice(index, 1);

    res.status(200).send({
        message: `Patient with ${id} deleted successfully`
    });
});

// 404 middleware
app.use((req, res) => {
    res.status(404).send("Resource not found");
});

// Error handling middleware
app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(statusCode).send({
        message: message
    });
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
