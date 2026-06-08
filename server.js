const express = require('express');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Custom Logger Middleware
app.use((req, res, next) => {
    const time = new Date().toLocaleTimeString();

    console.log(`[${req.method}] ${req.url} - ${time}`);

    next();
});

// Home Route
app.get('/', (req, res) => {
    res.send('Welcome to Data Hub API!');
});

// In-Memory Database
let blogPosts = [];

// GET ALL POSTS
app.get('/posts', (req, res) => {
    res.json(blogPosts);
});

// GET SINGLE POST
app.get('/posts/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const post = blogPosts.find(post => post.id === id);

    if (!post) {
        return res.status(404).json({
            message: 'Post not found'
        });
    }

    res.json(post);
});

// CREATE POST
app.post('/posts', (req, res) => {
    const newPost = req.body;

    blogPosts.push(newPost);

    res.status(201).json({
        message: 'Post Created',
        data: newPost
    });
});

// UPDATE POST
app.put('/posts/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = blogPosts.findIndex(
        post => post.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            message: 'Post not found'
        });
    }

    blogPosts[index] = req.body;

    res.json({
        message: 'Post Updated',
        data: req.body
    });
});

// DELETE POST
app.delete('/posts/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const postExists = blogPosts.some(
        post => post.id === id
    );

    if (!postExists) {
        return res.status(404).json({
            message: 'Post not found'
        });
    }

    blogPosts = blogPosts.filter(
        post => post.id !== id
    );

    res.json({
        message: 'Post Deleted'
    });
});

// LOGIN ROUTE
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (username && password) {
        return res.json({
            message: 'Login Successful',
            token: 'mock-jwt-token-123456'
        });
    }

    res.status(400).json({
        message: 'Invalid Credentials'
    });
});

// Health Check Route
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Server is running'
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});