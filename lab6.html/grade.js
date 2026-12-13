/*
 * PART 1: IDENTIFIED ERRORS & FIXES
 * Error 1 (grade.html, Line 9): Missing 'return' in onsubmit="return checkMark()", causing page reload.
 * Error 2 (grade.html, Line 17): Typo in onclick="showtable()"; changed to showTable().
 * Error 3 (grade.html, Line 19): Wrong script filename "grades.js"; fixed to "grade.js".
 * Error 4 (grade.js, Line 2): Missing '=' assignment operator in 'let name = ...'.
 * Error 5 (grade.js, Line 3): Missing '=' and wrong closing parenthesis ')' instead of ']' in '["mark"]'.
 * Error 6 (grade.js, Line 4): Used assignment '=' instead of comparison '===' in 'if (name === "")'.
 * Error 7 (grade.js, Line 8): Typo 'isNan(mark)'; corrected to 'isNaN(mark)'.
 * Error 8 (grade.js, Lines 8-16): Misplaced braces and used '&&' instead of '||' in range check 'mark < 0 || mark > 100'.
 * Error 9 (grade.js, Line 23): Missing closing parenthesis ')' in 'else if (mark >= 50)'.
 * Error 10 (grade.js, Line 24): Lowercase grade '"c"'; fixed to '"C"'.
 * Error 11 (grade.js, Line 26): Missing '=' operator in 'grade = "F";'.
 * Error 12 (grade.js, Line 28): Typo 'getElementByID' -> 'getElementById', missing '=', and missing quotes around " got grade ".
 * Error 13 (grade.js, Line 30): Typo 'style.colour'; fixed to 'style.color'.
 * Error 14 (grade.js, Line 31): 'return true;' submits and refreshes form; changed to 'return false;'.
 * Error 15 (grade.js, Lines 38-42): Loop started at i = 1 (missing grade A), '</table>' was inside loop, and 'innerHtml' -> 'innerHTML'.
 */

// Validate inputs, calculate grade, style output by grade, and show timestamp
function checkMark() {
    let name = document.forms["gradeForm"]["name"].value.trim();
    let mark = document.forms["gradeForm"]["mark"].value.trim();

    // Case 1: Check for empty name
    if (name === "") {
        alert("Name must be filled out.");
        return false;
    }

    // Extension (Part 2, Step 5): Check for empty mark
    if (mark === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    // Case 2: Check if mark is numeric
    if (isNaN(mark)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    mark = parseInt(mark, 10);

    // Case 3: Check if mark is within 0-100
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    // Determine grade and color (Extension Part 2, Step 6)
    let grade;
    let resultColor;

    if (mark >= 80) {
        grade = "A";
        resultColor = "green";
    } else if (mark >= 65) {
        grade = "B";
        resultColor = "green";
    } else if (mark >= 50) {
        grade = "C";
        resultColor = "orange";
    } else {
        grade = "F";
        resultColor = "red";
    }

    // Display result in appropriate color
    const resultEl = document.getElementById("result");
    resultEl.innerHTML = name + " got grade " + grade;
    resultEl.style.color = resultColor;

    // Extension (Part 2, Step 8): Display checked date and time
    const timeEl = document.getElementById("checkedTime");
    timeEl.innerHTML = "Checked on: " + Date();
    timeEl.style.color = resultColor;

    // Return false so the form does not refresh the page
    return false;
}

// Extension (Part 2, Step 7): Generate a random integer between 0 and 100
function generateRandomMark() {
    const randomNum = Math.floor(Math.random() * 101);
    document.getElementById("mark").value = randomNum;
}

// Display all 4 grades and their mark ranges in a table
function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    let tableHTML = "<table><tr><th>Grade</th><th>Mark range</th></tr>";

    // Start at i = 0 so Grade A is included
    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
    }

    tableHTML += "</table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;
}