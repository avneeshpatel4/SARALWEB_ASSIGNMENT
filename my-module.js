/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end] ranges (unsorted)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */
const mergeTimeRanges = (ranges, threshold) => {
    if (!Array.isArray(ranges) || ranges.length === 0) return [];

    // Step 1: Sort ranges by start time
    const sorted = ranges
        .map(r => [...r]) // shallow copy to avoid mutating original input
        .sort((a, b) => a[0] - b[0]);

    const merged = [sorted[0]];

    // Step 2: Loop and merge based on overlap/threshold gap
    for (let i = 1; i < sorted.length; i++) {
        const [currStart, currEnd] = sorted[i];
        const last = merged[merged.length - 1];
        const [lastStart, lastEnd] = last;

        const gap = currStart - lastEnd;

        // If overlapping or touching or within threshold → merge
        if (gap <= threshold) {
            last[1] = Math.max(lastEnd, currEnd);
        } else {
            // Otherwise start a new range
            merged.push([currStart, currEnd]);
        }
    }

    return merged;
};

module.exports = {
    mergeTimeRanges
};