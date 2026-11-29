# BIC21203 – Lab 4a: Client-Side Scripting (JavaScript)

## Student Information

- **Name:** SITI NURAIQAH BINTI SAHDAN
- **Student ID:** CI250076
- **Course:** BIC21203 – Web Development
- **Lab:** Lab 4a – Client-Side Scripting (JavaScript)

## Introduction

This repository contains the solutions for Lab 4a, which focuses on client-side scripting using JavaScript. The exercises demonstrate JavaScript functions, event handling, conditional statements, input validation, loops and DOM manipulation.

## Question 1 – Interactive Text Changer

**Description:**
This webpage changes a paragraph when the user clicks the "Change Message" button.

**JavaScript concepts:**
- DOM selection using `getElementById()`.
- Function declaration using `changeMessage()`.
- Event handling using `addEventListener()`.
- Text manipulation using `textContent`.

**How to run:**
1. Open the `Q1-Text-Changer` folder.
2. Open `index.html` in a web browser.
3. Click the "Change Message" button.
4. The paragraph changes to "Hello there!".

**Output screenshot:**
![Output Screenshots](screenshots/Q1-output.png)


---

## Question 2 – Smart Number Validator

**Description:**

This webpage accepts a number from the user and checks whether it is lower than, higher than or equal to 10. It also validates empty and invalid inputs.

**JavaScript concepts:**
- DOM selection using `getElementById()`.
- Function declaration using `checkInput()`.
- Conditional statements using `if...else if...else`.
- Input validation using `Number()` and `Number.isNaN()`.
- Event handling using `addEventListener()`.

**How to run:**

1. Open the `Q2-Number-Validator` folder.
2. Open `index.html` in a web browser.
3. Enter a number and click "Check".
4. The webpage displays the appropriate validation message.

**Test cases:**

| Input | Expected Result |
|---|---|
| 5 | The number is lower than 10 |
| 10 | The number is equal to 10 |
| 15 | The number is higher than 10 |
| abc | Please enter a valid number! |
| Empty | Please enter a valid number! |

**Output screenshots:**

_Add your Q2 screenshots here._

---

## Question 3 – Dynamic Number Generator

**Description:**

This webpage generates an ordered list containing numbers from 1 to 5 when the user clicks the "Generate" button.

**JavaScript concepts:**
- DOM selection using `getElementById()`.
- Function declaration using `generateNumbers()`.
- For loop.
- Element creation using `document.createElement()`.
- Text manipulation using `textContent`.
- Adding elements using `appendChild()`.

**How to run:**

1. Open the `Q3-Number-Generator` folder.
2. Open `index.html` in a web browser.
3. Click the "Generate" button.
4. An ordered list containing numbers 1 to 5 will appear.

**Output screenshot:**

_Add your Q3 screenshot here._

---

## Conclusion

This lab exercise provided practical experience in using JavaScript to create interactive webpages. I learned how to use functions, event listeners, conditional statements, input validation, for loops and DOM manipulation. I also gained experience in organising project files and managing source code using GitHub.
