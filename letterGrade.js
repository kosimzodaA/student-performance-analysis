function addLetterGrade(data) {
    if (!data) return [];
    return data.map(student => {
        let letter = "C";
        if (student.score >= 90) {
            letter = "A";
        } else if (student.score >= 75) {
            letter = "B";
        }
        // Возвращаем новый объект, не мутируя исходный
        return { ...student, letter };
    });
}

module.exports = addLetterGrade;
