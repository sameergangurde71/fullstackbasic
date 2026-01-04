import express from "express";

const app = express();

app.get('/', (req, res) => {
    res.send(`Server is ready`);
});

//get a list of 5 jokes
app.get('/api/jokes', (req, res) => {
    const jokes = [ 
        {
            id: 1,
            title: 'A joke',
            content: 'This is a joke'
        },
        {
            id: 2,
            title: 'B joke',
            content: 'This is a 2 joke'
        },
        {
            id: 3,
            title: 'C joke',
            content: 'This is a 3 joke'
        },
        {
            id: 4,
            title: 'D joke',
            content: 'This is a 4 joke'
        },
        {
            id: 5,
            title: 'E joke',
            content: 'This is a 5 joke'
        }
    ];
    res.send(jokes);
})

const port = process.env.PORT || 8000;

app.listen(port, () => {
    console.log(`Server at http://localhost:${port}`);
    }
);