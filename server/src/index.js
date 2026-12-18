const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 3001;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log('CloudResolve server running on port ' + PORT);
      console.log('Health check: http://localhost:' + PORT + '/api/health');
    });

  } catch (error) {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
};

startServer();