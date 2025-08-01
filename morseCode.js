function toggleMorse() {
    const morseButton = document.getElementById("morse-button");

    if (morseButton.textContent === "Morse") {
        morseButton.textContent = "-- --- .-. ... .";
    } else {
        morseButton.textContent = "Morse";
    }
}

const morseCodePack = {
    "A":".-", "B":"-...", "C":"-.-." ,"D":"-.." ,"E":"." ,"F":"..-." ,"G":"--." ,"H":"...." ,"I":".." ,"J":".---", "K":"-.-", "L":".-..", "M":"--", "N":"-.", "O":"---", "P":".--.", "Q":"--.-", "R":".-.", "S":"...", "T":"-", "U":"..-", "V":"...-", "W":".--", "X":"-..-", "Y":"-.--", "Z":"--..", "1":".----", "2":"..---", "3":"...--", "4":"....-", "5":".....", "6":"-....", "7":"--...", "8":"---..", "9":"----.",  "0":"-----", " ": "/"
}

function toMorse() {

    const input = document.getElementById("user-input").value.toUpperCase();

    let output = "";

    for (let char of input) {

        if (morseCodePack[char]) {
            output = output + morseCodePack[char] + " ";
        }
    }

    document.getElementById("user-output").textContent = `Your output is " ${output.trim()} "`;

}