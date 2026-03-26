/**
 * Split text into overlapping chunks by character count.
 * Attempts to split on sentence boundaries where possible.
 */
export function chunkDocument(
  text: string,
  chunkSize: number = 8000,
  overlap: number = 200
): string[] {
  const chunks: string[] = [];
  let startIndex = 0;

  while (startIndex < text.length) {
    let endIndex = Math.min(startIndex + chunkSize, text.length);

    // If not at the end of the document, try to find a sentence boundary
    if (endIndex < text.length) {
      // Search backwards from endIndex for a sentence-ending pattern
      const searchRegion = text.substring(startIndex, endIndex);
      const lastPeriod = searchRegion.lastIndexOf(". ");
      const lastQuestion = searchRegion.lastIndexOf("? ");
      const lastExclaim = searchRegion.lastIndexOf("! ");
      const lastBoundary = Math.max(lastPeriod, lastQuestion, lastExclaim);

      if (lastBoundary > chunkSize * 0.5) {
        endIndex = startIndex + lastBoundary + 2; // +2 for ". " etc.
      }
    }

    chunks.push(text.substring(startIndex, endIndex));

    // Move start index forward, accounting for overlap
    const nextStart = endIndex - overlap;

    // Ensure we always make forward progress
    if (nextStart <= startIndex) {
      startIndex = endIndex;
    } else {
      startIndex = nextStart;
    }
  }

  return chunks;
}
