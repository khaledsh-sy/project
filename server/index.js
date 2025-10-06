const express = require('express');
const app = express();
const PORT = 5000;
app.use(express.json());
const cors = require('cors')

app.use(cors())



const usersRoutes = require('./routes/UsersRoutes');
const commentsRoutes = require('./routes/commentsRoutes');
const breachesRoutes = require('./routes/breachesRoutes');
const productRoutes = require('./routes/productRoute');

app.use('/products', productRoutes);
app.use('/users', usersRoutes);
app.use('/comments', commentsRoutes);
app.use('/breaches', breachesRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
