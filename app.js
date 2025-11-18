const express = require('express');
const app = express();
require('dotenv').config();
require('express-async-errors');

const connectDB = require('./db/connect');

const mainRouter = require('./routes/main');
const notFound = require('./middle_wares/not-found-middleware');
const errorHandler = require('./middle_wares/error-handler-middlewear');

app.use(express.json());
app.use(express.static('./public'));

app.use('/api/v1', mainRouter)

app.use(notFound);
app.use(errorHandler);

const port = process.env.PORT || 9000;

start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(port, console.log(`Server started at ${port}`));
  } catch (error) {
    console.log(error);
  }
};
start();
