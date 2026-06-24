import mongoose from 'mongoose';
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { test_user } from './backend/controllers/usercontroller/app.user.controller.js';
import { test_product } from './backend/controllers/productcontroller/app.product.controller.js';

dotenv.config();
mongoose.connect(process.env.database_url)
    .then(() => console.log("Database is conected"))
    .catch((error) => console.log("Fatal error: " + console.error()))


const app = express();
app.use(cors());
app.listen(4000, () => console.log("The server is hearing"))

test_user();
test_product();