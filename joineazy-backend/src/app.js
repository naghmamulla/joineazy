const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

require('dotenv').config();



const { sequelize, testConnection } = require('./config/db');
const routes = require('./routes');
const User = require('./models/User');
const Project = require('./models/Project'); 

const app = express();
const gradeRoutes = require('./routes/gradeRoutes');
 
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
app.use('/api/grade', gradeRoutes); 

app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL ,
  credentials: true
}));
app.use(morgan('dev')); 
app.use(express.json());
app.use(express.urlencoded({ extended: true })); 


app.use('/api', routes);

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Joineazy API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      health: '/api/health'
    }
  });
});


app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await testConnection();

    
    await sequelize.sync({ alter: true }); 
    console.log('✓ Database models synchronized');

    app.listen(PORT, () => {
      console.log(`✓ Server running on port ${PORT}`);
      console.log(`✓ Environment: ${process.env.NODE_ENV}`);
      console.log(`✓ API available at http://localhost:${PORT}/api`);
    });

  } catch (error) {
    console.error('✗ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

module.exports = app;