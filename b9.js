function getStudentSummary(student) {
    let { name, age, list } = student;

    let total = 0;
    for (let subject of list) {
        total += subject.score;
    }
    let tbc = total / list.length;

    let rank = "";
    if (tbc >= 8.5) {
        rank = "Hs Gioi";
    } else if (tbc >= 7) {
        rank = "Hs Kha";
    } else if (tbc >= 5) {
        rank = "Hs Trung binh";
    } else {
        rank = "Hs Yeu";
    }

    let best = list[0];
    let weak = list[0];

    for (let subject of list) {
        if (subject.score > best.score) {
            best = subject;
        }
        if (subject.score < weak.score) {
            weak = subject;
        }
    }

    return `${name} is ${age} years old.\n` +
           `Average score: ${tbc} → ${rank}\n` +
           `Best subject: ${best.subject} (${best.score})\n` +
           `Weakest subject: ${weak.subject} (${weak.score})`;
}

let student = {
    name: "Dev",
    age: 20,
    list: [
        { subject: "Math", score: 9 },
        { subject: "English", score: 7.5 },
        { subject: "Physics", score: 6 },
        { subject: "Literature", score: 8.5 }
    ]
};

console.log(getStudentSummary(student));
