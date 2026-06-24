import { Schema, model } from 'mongoose';

const usersqueleton = new Schema({
    id: Number,
    user: String,
    email: String,
    password: String,
    fullname: String,
    street: String,
    number: Number,
    fracc: String,
    state: String,
    country: String,
    phone: Number,

});

export const userstable = new model("UsersTable", usersqueleton);