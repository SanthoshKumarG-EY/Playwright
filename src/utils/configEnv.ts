import dotenv from 'dotenv';
dotenv.config({path: './.env.dev'});

export const ENV = {
    username: process.env.APP_USERNAME!,
    password: process.env.APP_PASSWORD!
}