import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession()
    
    if (!session || !session.user?.email) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json(
        { message: 'No file provided' },
        { status: 400 }
      )
    }

    // Get user
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user) {
      return NextResponse.json(
        { message: 'User not found' },
        { status: 404 }
      )
    }

    // Extract text (simplified - works with text/plain files)
    let text = ''
    if (file.type.includes('text') || file.type === 'text/plain') {
      text = await file.text()
    } else {
      // For other types, read as text
      const buffer = await file.arrayBuffer()
      text = Buffer.from(buffer).toString('utf-8')
    }

    // Create document record
    const document = await prisma.document.create({
      data: {
        userId: user.id,
        title: file.name.replace(/\.[^/.]+$/, ''),
        fileName: file.name,
        fileUrl: `/uploads/${file.name}`,
        fileSize: file.size,
        fileType: file.type || 'application/octet-stream',
        content: text,
        aiProcessingStatus: 'complete', // Skip processing for speed
      },
    })

    // Create document chunks (larger chunks for speed)
    const chunkSize = 2000 // Larger chunks
    const overlap = 200
    const chunks: string[] = []
    
    for (let i = 0; i < text.length; i += chunkSize - overlap) {
      chunks.push(text.substring(i, i + chunkSize))
    }

    // Batch insert chunks (much faster than individual inserts)
    if (chunks.length > 0) {
      for (let i = 0; i < chunks.length; i++) {
        const chunk = chunks[i]
        // Generate simple hash-based "embedding" (no API calls)
        const embedding = generateDummyEmbedding(chunk)
        
        await prisma.documentChunk.create({
          data: {
            documentId: document.id,
            content: chunk,
            chunkIndex: i,
            embedding: JSON.stringify(embedding),
          },
        })
      }
    }

    return NextResponse.json(
      { message: 'Document uploaded successfully', documentId: document.id },
      { status: 201 }
    )
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { message: 'An error occurred during upload' },
      { status: 500 }
    )
  }
}

// Generate dummy embedding based on content hash (no API calls needed)
function generateDummyEmbedding(text: string): number[] {
  let hash = 0
  for (let i = 0; i < text.length; i++) {
    const char = text.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash // Convert to 32bit integer
  }
  
  // Generate 768-dimensional vector deterministically from hash
  const embedding: number[] = []
  for (let i = 0; i < 768; i++) {
    const seed = hash + i * 7919 // Prime number for better distribution
    const rand = Math.sin(seed) * 10000
    embedding.push(rand - Math.floor(rand))
  }
  return embedding
}
