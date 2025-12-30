const express = require("express");
const bodyParser = require("body-parser");

const activityRoutes = require("./routes/activity");

const app = express();
app.use(bodyParser.json());

// Health check
app.get("/", (req, res) => {
    res.send("Journey Custom Activity is running");
});

// Journey Builder endpoints
app.use("/activity", activityRoutes);

// IMPORTANT: Azure uses PORT from environment
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
