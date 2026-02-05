import { CHUNKING_CONFIG } from '@cursor-pm/core/constants'

export interface Chunk {
  content: string
  index: number
  charStart: number
  charEnd: number
}

/**
 * Chunks text into smaller pieces for processing by the AI.
 * Uses overlap to maintain context between chunks.
 */
export function chunkText(text: string): Chunk[] {
  const { maxChunkSize, overlapSize, minChunkSize } = CHUNKING_CONFIG
  const chunks: Chunk[] = []

  // Normalize whitespace and remove empty lines
  const normalizedText = text
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

  if (normalizedText.length === 0) {
    return []
  }

  // If text is smaller than max chunk size, return as single chunk
  if (normalizedText.length <= maxChunkSize) {
    return [{
      content: normalizedText,
      index: 0,
      charStart: 0,
      charEnd: normalizedText.length,
    }]
  }

  // Split by paragraphs first for better semantic boundaries
  const paragraphs = normalizedText.split(/\n\n+/)

  let currentChunk = ''
  let currentStart = 0
  let charPosition = 0

  for (let i = 0; i < paragraphs.length; i++) {
    const paragraph = paragraphs[i]
    const paragraphWithSeparator = i > 0 ? '\n\n' + paragraph : paragraph

    // If adding this paragraph would exceed max size
    if (currentChunk.length + paragraphWithSeparator.length > maxChunkSize) {
      // Save current chunk if it meets minimum size
      if (currentChunk.length >= minChunkSize) {
        chunks.push({
          content: currentChunk.trim(),
          index: chunks.length,
          charStart: currentStart,
          charEnd: charPosition,
        })

        // Start new chunk with overlap
        const overlapText = getOverlapText(currentChunk, overlapSize)
        currentChunk = overlapText + paragraphWithSeparator
        currentStart = charPosition - overlapText.length
      } else {
        // Current chunk too small, extend it
        currentChunk += paragraphWithSeparator
      }
    } else {
      currentChunk += paragraphWithSeparator
    }

    charPosition += paragraphWithSeparator.length
  }

  // Add final chunk
  if (currentChunk.trim().length >= minChunkSize) {
    chunks.push({
      content: currentChunk.trim(),
      index: chunks.length,
      charStart: currentStart,
      charEnd: normalizedText.length,
    })
  } else if (chunks.length > 0) {
    // Append to previous chunk if too small
    const lastChunk = chunks[chunks.length - 1]
    lastChunk.content = lastChunk.content + '\n\n' + currentChunk.trim()
    lastChunk.charEnd = normalizedText.length
  } else {
    // Edge case: single small chunk
    chunks.push({
      content: currentChunk.trim(),
      index: 0,
      charStart: 0,
      charEnd: normalizedText.length,
    })
  }

  return chunks
}

/**
 * Gets the last N characters from text, trying to break at word boundary
 */
function getOverlapText(text: string, targetLength: number): string {
  if (text.length <= targetLength) {
    return text
  }

  const start = text.length - targetLength
  const overlap = text.slice(start)

  // Try to break at a word boundary
  const wordBoundary = overlap.indexOf(' ')
  if (wordBoundary > 0 && wordBoundary < overlap.length * 0.3) {
    return overlap.slice(wordBoundary + 1)
  }

  return overlap
}

/**
 * Estimates token count (rough approximation)
 * Average English word is ~1.3 tokens, ~4 chars per token
 */
export function estimateTokenCount(text: string): number {
  return Math.ceil(text.length / 4)
}
