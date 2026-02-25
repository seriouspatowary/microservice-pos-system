import dotenv from 'dotenv';
dotenv.config({
  quiet: true
});


export const DB_URL = process.env.DB_URL ;
export const APP_PORT = process.env.APP_PORT ;


