/**
 * Generate embeddings for text chunks using deterministic hashing
 * (No Gemini API dependency - works offline)
 */
export async function generateEmbedding(text: string): Promise<number[]> {
  try {
    // Generate 768-dimensional vector deterministically from text hash
    let hash = 0
    for (let i = 0; i < text.length; i++) {
      const char = text.charCodeAt(i)
      hash = ((hash << 5) - hash) + char
      hash = hash & hash // Convert to 32bit integer
    }
    
    // Generate embedding deterministically
    const embedding: number[] = []
    for (let i = 0; i < 768; i++) {
      const seed = hash + i * 7919 // Prime number for better distribution
      const rand = Math.sin(seed) * 10000
      embedding.push(rand - Math.floor(rand))
    }
    return embedding
  } catch (error) {
    console.error('Error generating embedding:', error)
    // Return random embedding on error
    return new Array(768).fill(0).map(() => Math.random())
  }
}

/**
 * Calculate cosine similarity between two vectors
 */
export function cosineSimilarity(a: number[], b: number[]): number {
  const dotProduct = a.reduce((sum, val, i) => sum + val * b[i], 0)
  const magnitudeA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0))
  const magnitudeB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0))

  if (magnitudeA === 0 || magnitudeB === 0) {
    return 0
  }

  return dotProduct / (magnitudeA * magnitudeB)
}
