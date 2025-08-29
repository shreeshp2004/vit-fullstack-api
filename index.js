const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

// Utility function to alternate caps in reverse order
function alternatingCapsReverse(str) {
  let reversed = str.split("").reverse().join("");
  let result = "";
  for (let i = 0; i < reversed.length; i++) {
    result += i % 2 === 0 ? reversed[i].toUpperCase() : reversed[i].toLowerCase();
  }
  return result;
}

// ✅ POST /bfhl
app.post("/bfhl", (req, res) => {
  try {
    const { data } = req.body;

    if (!data || !Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        error: "Invalid input, expected { data: [...] }"
      });
    }

    let odd_numbers = [];
    let even_numbers = [];
    let alphabets = [];
    let special_characters = [];
    let sum = 0;
    let allAlphabets = [];

    data.forEach(item => {
      // Check if numeric
      if (!isNaN(item)) {
        let num = parseInt(item);
        if (num % 2 === 0) {
          even_numbers.push(item.toString());
        } else {
          odd_numbers.push(item.toString());
        }
        sum += num;
      }
      // Check if alphabets
      else if (/^[a-zA-Z]+$/.test(item)) {
        alphabets.push(item.toUpperCase());
        allAlphabets.push(item);
      }
      // Else special characters
      else {
        special_characters.push(item);
      }
    });

    const concat_string = alternatingCapsReverse(allAlphabets.join(""));

    res.status(200).json({
      is_success: true,
      user_id: "shreesh_pathak_06022004",
      email: "shreesh.prateek2022@vitstudent.ac.in",
      roll_number: "22BML0063",
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string
    });
  } catch (error) {
    res.status(500).json({
      is_success: false,
      error: "Something went wrong!"
    });
  }
});

// ✅ GET /bfhl (for testing)
app.get("/bfhl", (req, res) => {
  res.json({ operation_code: 1 });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
