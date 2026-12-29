
const quizTitle = "Cybersecurity Awareness Quiz";

console.log(quizTitle);

// Store all test scores
const testScores = [-1, 0, 49, 50, 74, 75, 100, 101];

// Function to check the result
function checkResult(score) {

    if (score < 0 || score > 100) {
        return "Invalid score";
    }
    else if (score < 50) {
        return "Try again";
    }
    else if (score < 75) {
        return "Pass";
    }
    else {
        return "Distinction";
    }

}

// Process every score using for...of
for (const score of testScores) {

    const result = checkResult(score);

    console.log("Score: " + score + " - " + result);

}
