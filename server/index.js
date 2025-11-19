const express = require('express');
const path = require('path');
const app = express();

const distPath = path.join(__dirname, '../client/dist');

app.use(express.urlencoded({ extended: false }));
app.use(express.static(distPath));

app.get('/', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(3000, () => {
  console.log('running');
});
