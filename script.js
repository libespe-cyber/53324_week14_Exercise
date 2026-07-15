function checkAnswer() {

    // 選択された答えを取得
    let answer =
    document.querySelector('input[name="quiz"]:checked');


    // 何も選択していない場合
    if (answer == null) {

        document.getElementById("result").innerHTML =
        "Please select an answer.";

    }

    // Italyを選択した場合
    else if (answer.value == "Italy") {

        document.getElementById("result").innerHTML =
        "Correct! I visited Italy.";

    }

    // 不正解の場合
    else {

        document.getElementById("result").innerHTML =
        "Incorrect. The correct answer is Italy.";

    }

}