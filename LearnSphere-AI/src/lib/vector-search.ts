import { prisma } from './prisma'
import { generateEmbedding, cosineSimilarity } from './embedding'

export interface SearchResult {
  id: string
  content: string
  score: number
}

/**
 * Search for relevant document chunks using semantic similarity
 */
export async function searchChunks(
  documentId: string,
  query: string,
  limit: number = 5
): Promise<SearchResult[]> {
  try {
    // Generate embedding for the query
    const queryEmbedding = await generateEmbedding(query)

    // Get all chunks for the document
    const chunks = await prisma.documentChunk.findMany({
      where: { documentId },
      select: {
        id: true,
        content: true,
        embedding: true,
      },
    })

    if (chunks.length === 0) {
      return []
    }

    // Calculate similarity scores
    const results: SearchResult[] = chunks
      .map((chunk) => {
        let score = 0
        
        if (chunk.embedding) {
          try {
            const embedding = JSON.parse(chunk.embedding)
            score = cosineSimilarity(queryEmbedding, embedding)
          } catch (e) {
            // If embedding parsing fails, use keyword matching as fallback
            const queryWords = query.toLowerCase().split(/\s+/)
            const contentLower = chunk.content.toLowerCase()
            score = queryWords.filter((word) => contentLower.includes(word)).length / queryWords.length
          }
        }

        return {
          id: chunk.id,
          content: chunk.content,
          score,
        }
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)

    return results
  } catch (error) {
    console.error('Error searching chunks:', error)
    // Fallback: return first N chunks if semantic search fails
    const chunks = await prisma.documentChunk.findMany({
      where: { documentId },
      select: {
        id: true,
        content: true,
      },
      take: limit,
    })

    return chunks.map((chunk) => ({
      id: chunk.id,
      content: chunk.content,
      score: 0,
    }))
  }
}

/**
 * Keyword search across document chunks
 */
export async function keywordSearch(
  documentId: string,
  keywords: string[],
  limit: number = 5
): Promise<SearchResult[]> {
  try {
    const chunks = await prisma.documentChunk.findMany({
      where: { documentId },
      select: {
        id: true,
        content: true,
      },
    })

    const results: SearchResult[] = chunks
      .map((chunk) => {
        const contentLower = chunk.content.toLowerCase()
        let score = 0

        keywords.forEach((keyword) => {
          const count = (contentLower.match(new RegExp(keyword.toLowerCase(), 'g')) || []).length
          score += count
        })

        return {
          id: chunk.id,
          content: chunk.content,
          score,
        }
      })
      .filter((result) => result.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)

    return results
  } catch (error) {
    console.error('Error in keyword search:', error)
    return []
  }
}
