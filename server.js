const express = require('express');
require('dotenv').config();

const app = express();
const port = process.env.SERVER_PORT;

app.use(express.json());

app.use(require('./src/routes/shortner.route'));

app.listen(port, () => {
    console.log(`listening to connections on port ${port}...`);
})