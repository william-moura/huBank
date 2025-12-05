"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
const port = 3000;
app.use(express_1.default.json()); // Enable JSON body parsing
app.get('/', (req, res) => {
    res.send('Hello from Express with TypeScript!');
});
app.get('/users/:id', (req, res) => {
    const userId = req.params.id;
    res.json({ message: `User ID: ${userId}` });
});
app.post('/users', (req, res) => {
    const newUser = req.body;
    console.log('New user:', newUser);
    res.status(201).json({ message: 'User created successfully', user: newUser });
});
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
