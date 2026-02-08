
app.get("/", (req, res) => {
    res.send("Server is running ✅ Complaint API is ready");
});

const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();
app.use(cors());
app.use(express.json());

// EMAIL CONFIG
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "kayalvizhiboopathi06@gmail.com",
        pass: "tyywpkakeersjjnf" // Gmail App Password
    }
});

// API
app.post("/complaint", (req, res) => {
    const { name, email, issue } = req.body;

    const mailOptions = {
        from: "kayalvizhiboopathi06@gmail.com",
        to: "kayalvizhiboopathi06@gmail.com",
        subject: "🚨 New Complaint Received",
        text: `
New Complaint Received 🚨

Name: ${name}
Email: ${email}

Complaint:
${issue}
        `
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log(error);
            return res.status(500).json({ status: "error" });
        }
        res.json({ status: "success" });
    });
});

// SERVER START
app.listen(5000, () => {
    console.log("Server running on http://127.0.0.1:5000");
});
