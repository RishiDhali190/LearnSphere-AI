import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { generateQuiz } from '@/lib/ai'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession()
    
    if (!session || !session.user?.email) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { documentId, questionCount = 5 } = await request.json()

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

    if (!document || !document.content) {
      return NextResponse.json(
        { message: 'Document not found' },
        { status: 404 }
      )
    }

    // Generate quiz questions
    const questions = await generateQuiz(document.content, questionCount)

    // Create quiz record
    const quiz = await prisma.quiz.create({
      data: {
        userId: user.id,
        documentIds: documentId, // Store as string (will parse as needed)
        title: `Quiz - ${document.title}`,
        description: `Generated quiz from ${document.title}`,
      },
    })

    // Save questions
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i]
      await prisma.question.create({
        data: {
          quizId: quiz.id,
          type: q.type,
          questionText: q.question,
          options: q.options ? JSON.stringify(q.options) : null,
          correctAnswer: q.correctAnswer,
          explanation: q.explanation,
          order: i,
        },
      })
    }

    return NextResponse.json(
      {
        quizId: quiz.id,
        title: quiz.title,
        questionCount: questions.length,
        questions,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Quiz generation error:', error)
    return NextResponse.json(
      { message: 'An error occurred' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession()
    
    if (!session || !session.user?.email) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const documentId = searchParams.get('documentId')

    if (!documentId) {
      return NextResponse.json(
        { message: 'documentId is required' },
        { status: 400 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user) {
      return NextResponse.json(
        { message: 'User not found' },
        { status: 404 }
      )
    }

    const quizzes = await prisma.quiz.findMany({
      where: {
        userId: user.id,
        documentId,
      },
      include: {
        questions: true,
        attempts: {
          orderBy: { completedAt: 'desc' },
          take: 1,
        },
      },
    })

    return NextResponse.json(quizzes)
  } catch (error) {
    console.error('Error fetching quizzes:', error)
    return NextResponse.json(
      { message: 'An error occurred' },
      { status: 500 }
    )
  }
}
