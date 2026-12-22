export function calculateMetrics(records, field) {
  if (records.length === 0) {
    return { average: 0, median: 0 };
  }

  const numbers = records
    .map((record) => Number(record[field]))
    .sort((a, b) => a - b);

  const sum = numbers.reduce((total, number) => total + number, 0);
  const average = sum / numbers.length;

  const middle = Math.floor(numbers.length / 2);

  const median =
    numbers.length % 2 === 0
      ? (numbers[middle - 1] + numbers[middle]) / 2
      : numbers[middle];

  return { average, median };
}