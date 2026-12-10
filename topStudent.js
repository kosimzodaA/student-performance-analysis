function findTopStudent(data) {
    if (!data || data.length === 0) return null;
    return data.reduce((top, current) =>
        current.score > top.score ? current : top
    ).name;
}

module.exports = findTopStudent;
