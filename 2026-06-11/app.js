function getGrade(score){
    if (score >= 90) {return 'A';}
    else if (score >= 80) {return 'B';}
    else if (score >= 70) {return 'C';}
    else if (score >= 60) {return 'D';}
    else {return 'F';}
}

function isPassed(score){
    if (score >= 60) {return true;}
    else {return false}
}

function getAverage(scores){
    let average = 0;
    for (let i= 0; i<scores.length; i++){
        average += scores[i];}
    return average / scores.length;
}

function getPassedScores(scores){
    return scores.filter(function(score) {
        return score >= 60;
    })
}

function getScoreMessages(scores){
    return scores.map(function(score){
        let grade = getGrade(score);
        return `${score}점은 ${grade}등급입니다.`
    });
}

function printscoreReport(scores){
    scores.forEach(function(score){
        let passed = isPassed(score);
        let result = passed ? "합격" : "불합격";
        console.log(`점수: ${score}점 - ${result}`);
    })
}

function printSummary(scores){
    let avg = getAverage(scores);
    console.log(`평균점수: ${avg}점`);
    let passedList = getPassedScores(scores);
    console.log(`합격한 점수 목록: [${passedList}]`);
    let messages = getScoreMessages(scores);
    messages.forEach(function(msg){
        console.log(msg);
    })
}

const names = ["민수", "지은", "도윤", "서연", "하준", "유나", "지호"];

function printNamedScoreReport(names, scores){
    names.forEach(function(name, index){
        let score = scores[index];
        let grade = getGrade(score);
        let passed = isPassed(score);
        let result = passed ? "합격" : "불합격";
        console.log(`이름: ${name}, 점수: ${score}점, 학점: ${grade}, 결과: ${result}`)
    });
}