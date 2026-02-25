import express from "express";
import catalogRoutes from './api/catalog.route.js';
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/', catalogRoutes);
export default app;
