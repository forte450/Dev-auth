import app  from './src/app.js';
import connectDB from './src/config/databse.js';

// Connect to MongoDB
connectDB();  

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}
);



