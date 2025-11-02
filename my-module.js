/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */
const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  const sortedByHimanshu = ranges.slice().sort((a, b) => a[0] - b[0]);
  const mergedByHimanshu = [];
  let [currentStart, currentEnd] = sortedByHimanshu[0];

  for (let i = 1; i < sortedByHimanshu.length; i++) {
    const [nextStart, nextEnd] = sortedByHimanshu[i];

    if (nextStart <= currentEnd) {
      currentEnd = Math.max(currentEnd, nextEnd);
    } else if (nextStart - currentEnd <= threshold) {
      currentEnd = nextEnd;
    } else {
      mergedByHimanshu.push([currentStart, currentEnd]);
      currentStart = nextStart;
      currentEnd = nextEnd;
    }
  }

  mergedByHimanshu.push([currentStart, currentEnd]);
  return mergedByHimanshu;
};

module.exports = { mergeTimeRanges };