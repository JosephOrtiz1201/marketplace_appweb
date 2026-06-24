import { userstable } from '../../models/usermodel/app.user.model.js';

userstable.create({
    id: 1,
    user: "admin",
    email: "admin@email.com",
    password: "admin123",
    fullname: "admin",
    street: "null",
    number: 0,
    fracc: "null",
    state: "null",
    country: "null",
    phone: 0,
})

const test_user = () => console.log("User controller is working");

export { test_user }