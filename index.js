import express from 'express'
import mongoose from 'mongoose';
import { router } from './routes/product.route.js';
const app = express()

//middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

//Home route
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Welcome Page' });
})

//Routers
app.use('/api/products',router);

//DB connection
mongoose.connect('mongodb+srv://sangeethatamilaiah:NPpYhvYeKUYWU9G1@cluster0.3kc9shf.mongodb.net/simpleCRUD?retryWrites=true&w=majority&appName=Cluster0')
  .then(()=>{
    console.log('Connected to MongoDB')
    app.listen(3000, () => {
      console.log('Server is running on port 3000')
    })
  })



