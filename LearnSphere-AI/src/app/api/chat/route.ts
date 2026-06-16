import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { searchChunks } from '@/lib/vector-search'

// Helper function to generate demo responses
function generateDemoResponse(message: string, docTitle: string, chunks: any[], citations: string[]): string {
  let response = `📄 **Based on your document: "${docTitle}"**\n\n`
  response += `**Your Question:** ${message}\n\n`
  
  if (chunks.length > 0) {
    response += '**Relevant Information Found:**\n\n'
    chunks.forEach((chunk, idx) => {
      // Clean up the text - remove special characters and truncate
      let preview = chunk.content
        .replace(/[^\w\s.,!?-]/g, '') // Remove special chars
        .substring(0, 200) // Limit length
        .trim()
      
      if (!preview) preview = "[Content not displayable]"
      
      response += `**[Source ${idx + 1}]** ${preview}...\n\n`
      citations.push(preview.substring(0, 100))
    })
  } else {
    response += '❌ No relevant information found in your document. Try uploading a document with clearer text content.'
  }
  
  response += '\n_📝 Running in demo mode - Install a real Gemini API key for full AI capabilities_'
  return response
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession()
    
    if (!session || !session.user?.email) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { message, documentId, sessionId } = await request.json()

    if (!message || !documentId) {
      return NextResponse.json(
        { message: 'Message and documentId are required' },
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

    // Verify document access
    const document = await prisma.document.findFirst({
      where: {
        id: documentId,
        userId: user.id,
      },
    })

    if (!document) {
      return NextResponse.json(
        { message: 'Document not found' },
        { status: 404 }
      )
    }

    // Search relevant chunks
    const relevantChunks = await searchChunks(documentId, message, 3)
    const citations: string[] = []

    // Generate AI response
    let aiResponse = ''
    
    try {
      // Try to use real API
      const { generateResponse } = await import('@/lib/ai')
      aiResponse = await generateResponse({
        message,
        documentContent: document.content || '',
        chunks: relevantChunks.map(c => c.content),
        onCitation: (citation) => citations.push(citation),
      })
    } catch (apiError: any) {
      console.error('API Error:', apiError?.message)
      // Fall back to demo mode
      aiResponse = generateDemoResponse(message, document.title, relevantChunks, citations)
    }

    // Save or get chat session
    let chatSession = sessionId
      ? await prisma.chatSession.findUnique({
          where: { id: sessionId },
        })
      : null

    if (!chatSession) {
      chatSession = await prisma.chatSession.create({
        data: {
          userId: user.id,
          documentIds: documentId,
          title: message.substring(0, 50),
        },
      })
    }

    // Save user message
    await prisma.message.create({
      data: {
        sessionId: chatSession.id,
        role: 'user',
        content: message,
        citationsJson: JSON.stringify([]),
      },
    })

    // Save assistant message
    await prisma.message.create({
      data: {
        sessionId: chatSession.id,
        role: 'assistant',
        content: aiResponse,
        citationsJson: JSON.stringify(citations),
      },
    })

    // Update learning progress with error handling
    try {
      await prisma.learningProgress.update({
        where: { userId: user.id },
        data: {
          totalChatMessages: {
            increment: 1,
          },
          lastActivityAt: new Date(),
        },
      })
    } catch (err: any) {
      // If record doesn't exist, create it
      if (err.code === 'P2025') {
        try {
          await prisma.learningProgress.create({
            data: {
              userId: user.id,
              totalChatMessages: 1,
              lastActivityAt: new Date(),
            },
          })
        } catch (createErr) {
          console.error('Error creating learning progress:', createErr)
        }
      }
    }

    return NextResponse.json({
      message: aiResponse,
      citations,
      sessionId: chatSession.id,
    })
  } catch (error) {
    console.error('Chat error:', error)
    return NextResponse.json(
      { message: 'Sorry, I encountered an error processing your message. Please try again.' },
      { status: 500 }
    )
  }
}
