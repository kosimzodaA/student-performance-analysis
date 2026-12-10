function calculateAverage(data) {
    if (!data || data.length === 0) return 0;
    const total = data.reduce((sum, item) => sum + item.score, 0);
    return Number((total / data.length).toFixed(2));
}
module.exports = calculateAverage;
