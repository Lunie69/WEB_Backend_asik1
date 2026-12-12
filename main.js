
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});

app.post('/calculate-bmi', (req, res) => {

    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    if (
        req.body.weight === '' ||
        req.body.height === '' ||
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        return res.status(400).send(`
            <h1>Invalid Input</h1>
            <p>Weight and height must be positive numbers.</p>
            <a href="/">Go Back</a>
        `);
    }

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);

    let category;
    let resultClass;

    if (bmi < 18.5) {
        category = 'Underweight';
        resultClass = 'underweight';
    } else if (bmi < 25) {
        category = 'Normal Weight';
        resultClass = 'normal';
    } else if (bmi < 30) {
        category = 'Overweight';
        resultClass = 'overweight';
    } else {
        category = 'Obese';
        resultClass = 'obese';
    }

    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BMI Result</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>

            <div class="container">
                <h1>BMI Result</h1>

                <div class="result ${resultClass}">
                    <h2>Your BMI: ${bmi.toFixed(2)}</h2>
                    <h3>${category}</h3>
                </div>

                <a href="/" class="back-button">Calculate Again</a>
            </div>

        </body>
        </html>
    `);
});

