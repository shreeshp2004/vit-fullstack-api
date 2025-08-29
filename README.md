# VIT Fullstack API

This project is built as part of the **VIT Fullstack Assignment**.  
It is a REST API developed using **Node.js & Express**, deployed on a cloud hosting provider.

---

## 🚀 Features
- **POST /bfhl**  
  Takes in an array of strings and returns:
  - `is_success` → Status of operation
  - `user_id` → Full name in lowercase with DOB (e.g., `shreesh_pathak_06022004")
  - `email` → shreesh.prateek2022@vitstudent.ac.in
  - `roll_number` → 22BML0063
  - `odd_numbers` → Numbers that are odd
  - `even_numbers` → Numbers that are even
  - `alphabets` → Alphabets in uppercase
  - `special_characters` → Non-alphanumeric characters
  - `sum` → Sum of numbers (as string)
  - `concat_string` → Reversed concatenation of alphabets with alternating caps

- **GET /bfhl**  
  Returns a simple JSON success response.

---

## 📂 Project Structure
vit-fullstack-api/
│── node_modules/
│── index.js
│── package.json
│── package-lock.json
│── README.md
