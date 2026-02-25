import express from "express";
import catalogRoutes from './api/catalog.route.js';
import {httpLogger} from "./utils/index.js"

import { HandleErrorWithLogger } from "./utils/error/handler.js";


const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/', catalogRoutes)

app.use(HandleErrorWithLogger)


export default app;