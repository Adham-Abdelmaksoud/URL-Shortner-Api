const express = require('express');
const ShortnerController = require('../controllers/shortner.controller')

const app = express.Router();

app.post('/shorten', ShortnerController.shorten);
app.get('/shorten', ShortnerController.get_all_urls);
app.get('/shorten/:shortcode', ShortnerController.get_url);
app.put('/shorten/:shortcode', ShortnerController.update_url);
app.delete('/shorten/:shortcode', ShortnerController.delete_url);
app.get('/shorten/:shortcode/stats', ShortnerController.get_all_urls_stats);

module.exports = app;