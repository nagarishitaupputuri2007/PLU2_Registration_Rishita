require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const registerRouter = require('./routes/register');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cookieParser());

app.use('/api', registerRouter);

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
