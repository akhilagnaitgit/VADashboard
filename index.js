
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const customerRoutes = require('./routes/customerRoutes');
require('dotenv').config();


const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/customers', customerRoutes);


// Root route
app.get("/", (req, res) => {
  res.send("✅ Server is running!");
});







app.listen(port, () => {
    console.log(`Sever is running at http://localhost:${port}`);    
});

