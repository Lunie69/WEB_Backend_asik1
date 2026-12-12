# WEB_Backend_asik1
## Nurlanov Shakhriyar | SE-2512
1. Project Description

The goal of this assignment is to create a simple BMI (Body Mass Index) Calculator using Node.js and Express.

The application allows users to enter their weight and height. The server calculates their BMI and displays the result with the corresponding category.

2. Project Initialization

First, I created a new Node.js project and installed Express.

Commands used:

npm init -y
npm install express

The package.json file was created automatically and Express was added as a project dependency.

Screenshot:
<img width="504" height="59" alt="{C3B6721A-9771-4C94-A970-E2A43FA49733}" src="https://github.com/user-attachments/assets/4d61b06d-9629-45ec-b7ff-b1143417dfee" />
<img width="567" height="55" alt="{0B87038E-0385-4710-9D64-825B27D8844E}" src="https://github.com/user-attachments/assets/e3a9c221-88d9-4159-af54-77f9d71a5f9c" />



3. Project Structure

The project contains the following files:

main.js - contains the Express server, routes, validation and BMI calculation.

public/index.html - contains the HTML form.

public/style.css - contains the CSS styles.

package.json - contains project information and dependencies.

Screenshot:
<img width="284" height="305" alt="{61421C85-5A22-441F-960D-484A81A38413}" src="https://github.com/user-attachments/assets/d2be5fab-139a-40a1-a774-d1c3c4572cac" />



4. Express Server and Middleware

I created an Express server that listens on port 3000.

The following middleware is used:

app.use(express.urlencoded({ extended: true }));

It allows the server to receive and process data submitted through HTML forms.

I also used:

app.use(express.static('public'));

This allows the browser to access static files such as HTML and CSS.

Screenshot:
<img width="594" height="109" alt="{641BBC5A-F256-41DD-87DE-DD556D4DADB2}" src="https://github.com/user-attachments/assets/d569225e-d03a-42b1-a2d0-86ec534efd28" />



5. Routing

Two main routes were implemented.

GET /

This route displays the main BMI Calculator page with the input form.

POST /calculate-bmi

This route receives the user's weight and height, validates the input and calculates BMI.

The POST request is used to send form data to the server.

Screenshot:
<img width="679" height="318" alt="{E61A56A3-92EF-4A85-9E46-78F54B7DFF80}" src="https://github.com/user-attachments/assets/0e1ddb96-676e-431a-83a4-cca450f949ee" />



6. BMI Calculation and Validation

The BMI is calculated using the following formula:

BMI = Weight (kg) / Height (m)²

Height is converted from centimeters to meters before calculation.

The server checks that:

Weight and height are provided.

Both values are finite numbers.

Both values are greater than zero.

If the input is invalid, the server returns an error response with status code 400.
Screenshot:
<img width="612" height="472" alt="{F2A870FB-A7CA-49E2-BA4B-3436B0B1451C}" src="https://github.com/user-attachments/assets/44d4a1e2-8532-4375-bc04-ec5905b1cf1c" />



7. User Interface and CSS

I created a simple and responsive HTML form with two input fields:

Weight (kg)

Height (cm)

The page also contains a Calculate BMI button.

CSS was used to style the form, input fields, button and result section.

Different background colors are used for BMI categories.
The form also uses basic HTML validation with required fields and minimum values.

Screenshot:
<img width="568" height="432" alt="{044EAC75-02FC-4E96-A571-4CF94B613D9A}" src="https://github.com/user-attachments/assets/cb7617fe-d6b6-415c-9abe-3a5b852f5c28" />
<img width="434" height="378" alt="{E2A82A91-AE5C-4FB2-A12B-C5EA942423EF}" src="https://github.com/user-attachments/assets/10562cf5-aec2-4007-834c-4ce675f79b3b" />
<img width="464" height="503" alt="{D057C11B-13E7-4B12-A0E5-F5F80EDBC9DB}" src="https://github.com/user-attachments/assets/8638b70f-d2af-4f69-9141-89e2c1f98472" />



8. Application Testing

I tested the application using different weight and height values to check whether the BMI calculation and category selection work correctly.I also tested invalid input values, including empty fields, zero and negative numbers.

Screenshots:

Normal Weight
<img width="637" height="381" alt="{5CCA2E94-DFD2-4B0E-B4DC-78A0E736E042}" src="https://github.com/user-attachments/assets/97c9dbe3-489c-4d60-b9a0-55a2903adb1c" />



Underweight
<img width="632" height="399" alt="{8D7C9E19-57FA-424D-9145-99AF17CBB3C2}" src="https://github.com/user-attachments/assets/d298495c-b2cf-4e6b-83d2-ec3a8c81a0dc" />



Overweight
<img width="677" height="435" alt="{0430BE6A-57FA-4822-952E-06CB0E7A54CC}" src="https://github.com/user-attachments/assets/85995512-9928-4ae2-9abc-571d30375512" />



Obese
<img width="599" height="415" alt="{7457C974-1A7F-4599-A7F7-C82D212A87A1}" src="https://github.com/user-attachments/assets/b18bab7c-5fce-434e-a1a3-0a675f717dfc" />



Invalid Input
<img width="579" height="388" alt="{DB896529-EC3D-437D-B679-7C9E001C7DB0}" src="https://github.com/user-attachments/assets/cf3a994e-7b96-42d6-a608-4fb9d4b71fdd" />

10. Summary

During this assignment, I created a BMI Calculator using Node.js and Express.

I learned how to create an Express server, work with GET and POST requests, use middleware, handle form data and implement server-side validation.

I also practiced calculating BMI, displaying different result categories and styling a simple responsive web page.
