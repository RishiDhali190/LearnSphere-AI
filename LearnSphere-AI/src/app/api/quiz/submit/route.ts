import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { generateRecommendations } from '@/lib/ai'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession()
    
    if (!session || !session.user?.email) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { quizId, responses } = await request.json()

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user) {
      return NextResponse.json(
        { message: 'User not found' },
        { status: 404 }
      )
    }

    // Get quiz with questions
    const quiz = await prisma.quiz.findFirst({
      where: {
        id: quizId,
        userId: user.id,
      },
      include: {
        questions: true,
      },
    })

    if (!quiz) {
      return NextResponse.json(
        { message: 'Quiz not found' },
        { status: 404 }
      )
    }

    // Calculate score
    let correctAnswers = 0
    const totalQuestions = quiz.questions.length

    for (let i = 0; i < responses.length; i++) {
      const response = responses[i]
      const question = quiz.questions[i]

      if (question && response.answer === question.correctAnswer) {
        correctAnswers++
      }
    }

    const score = (correctAnswers / totalQuestions) * 100

    // Save quiz attempt
    const attempt = await prisma.quizAttempt.create({
      data: {
        userId: user.id,
        quizId,
        score,
        totalQuestions,
        correctAnswers,
        responsesJson: JSON.stringify(responses),
        startedAt: new Date(),
      },
    })

    // Generate recommendations if score is below threshold
    const recommendations =
      score < 75 ? await generateRecommendations(responses, score) : []

    // Save recommendations
    for (const topic of recommendations) {
      await prisma.recommendation.create({
        data: {
          userId: user.id,
          topic,
          reason: `Based on your quiz score of ${score.toFixed(1)}%`,
          priority: score < 50 ? 'high' : score < 75 ? 'medium' : 'low',
        },
      })
    }

    // Update learning progress
    await prisma.learningProgress.update({
      where: { userId: user.id },
      data: {
        quizzesCompleted: {
          increment: 1,
        },
        averageQuizScore: {
          increment: score / totalQuestions,
        },
        lastActivityAt: new Date(),
      },
    })

    return NextResponse.json(
      {
        attemptId: attempt.id,
        score: score.toFixed(1),
        correctAnswers,
        totalQuestions,
        recommendations,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Quiz submission error:', error)
    return NextResponse.json(
      { message: 'An error occurred' },
      { status: 500 }
    )
  }
}
