import express, { Request, Response } from 'express';

const app = express();
const port = 3000;

app.use(express.json()); // Enable JSON body parsing

app.get('/', (req: Request, res: Response) => {
    res.send('Hello from Express with TypeScript!');
});

app.get('/users/:id', (req: Request, res: Response) => {
    const userId: string = req.params.id;
    res.json({ message: `User ID: ${userId}` });
});

interface User {
    name: string;
    email: string;
}

app.post('/users', (req: Request<{}, {}, User>, res: Response) => {
    const newUser: User = req.body;
    console.log('New user:', newUser);
    res.status(201).json({ message: 'User created successfully', user: newUser });
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});