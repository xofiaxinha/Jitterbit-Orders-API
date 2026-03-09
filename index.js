const express = require('express');
const app = express();
const orderRoutes = require('./routes/orderRoutes');

app.use(express.json()); // Para receber JSON
app.use('/', orderRoutes);

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
