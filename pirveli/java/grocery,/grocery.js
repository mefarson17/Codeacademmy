let studentName = 'Giorgi';
let scoreMath = 55;
let scoreEnglish = 55;
let scoreHistory = 55;
let extraCredit = true;
let sashualo = scoreEnglish + scoreHistory + scoreMath ;
console.log("gamsvleli minimumi qula aris 160") ;

//studenbtis saxeli
if (studentName) {
    console.log(`student: ${studentName}`);
}else {
    console.log("student: unknown");
}

//chabareba matematika
if (scoreMath >=90) {
    console.log("Grade: A");
}else if (scoreMath >=75) {
    console.log("Grade: B");
}else if (scoreMath >=55) {
    console.log("Grade: C");
}else {
    console.log("Failed")
}
//inglisuri
if (scoreEnglish >=90) {
    console.log("Grade: A");
}else if (scoreEnglish >=75) {
    console.log("Grade: B");
}else if (scoreEnglish >=55) {
    console.log("Grade: C");
}else {
    console.log("Failed")
}
//istoria
if (scoreHistory >=90) {
    console.log("Grade: A");
}else if (scoreHistory >=75) {
    console.log("Grade: B");
}else if (scoreHistory >=55) {
    console.log("Grade: C");
}else {
    console.log("Failed")
}


if (sashualo >= 180) {
    console.log("Congrats, you passed!");
} else if (extraCredit) {
    console.log("Passed due to extra credit");
} else {
    console.log("Failed");
}


console.log(`sashualo qula: ${sashualo}`)