import { Groq } from "groq-sdk";

export interface GenerateResponseParams {
  message: string
  documentContent: string
  chunks: string[]
  onCitation?: (citation: string) => void
}

export async function generateResponse(params: GenerateResponseParams): Promise<string> {
  try {
    if (!process.env.GROQ_API_KEY) {
      throw new Error('No Groq API key')
    }

    const client = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });

    const systemPrompt = params.chunks.length > 0 
      ? `You are a helpful AI assistant. Answer the user's question comprehensively and naturally.

Document context available:
${params.chunks.map((chunk, i) => `[${i + 1}] ${chunk}`).join('\n\n')}

If the question is about the document, use the provided context. If the question is unrelated to the document, provide a general answer without forcing document references.`
      : `You are a helpful AI assistant. Answer the user's question comprehensively and naturally. There is no document context available.`;

    const response = await client.chat.completions.create({
      model: "mixtral-8x7b-32768",
      max_tokens: 1024,
      messages: [
        {
          role: "system",
          content: systemPrompt
        },
        {
          role: "user",
          content: params.message
        }
      ],
    });

    const text = response.choices[0].message?.content || '';

    // Extract source references if any
    const sourcePattern = /\[(\d+)\]/g
    let match
    while ((match = sourcePattern.exec(text)) !== null) {
      const sourceIndex = parseInt(match[1]) - 1
      if (params.onCitation && params.chunks[sourceIndex]) {
        params.onCitation(params.chunks[sourceIndex])
      }
    }

    return text
  } catch (error: any) {
    console.error('Error generating response:', error?.message)
    // Return a sensible fallback message
    if (params.chunks.length > 0) {
      return `Based on your document, here's what I found relevant to "${params.message}": ${params.chunks[0]?.substring(0, 200) || 'Unable to generate response.'}`
    }
    return `I understand your question: "${params.message}". Unfortunately, I'm unable to generate a detailed response at the moment. Please try again or ensure your API key is configured.`
  }
}

export async function generateSummary(content: string): Promise<string> {
  try {
    if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === 'gsk_6iDxi2WJYAhixdOfHmU9WGdyb3FYPCS5TqFU7jv9B1PwYLdxMz5Dgroq') {
      // Generate demo summary from content
      const sentences = content.split('.').slice(0, 5).join('.')
      return sentences ? sentences + '.' : 'Unable to generate summary - no content available.'
    }

    const client = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });

    const response = await client.chat.completions.create({
      model: "mixtral-8x7b-32768",
      max_tokens: 512,
      messages: [
        {
          role: "user",
          content: `Provide a concise 3-5 sentence summary of this text:\n\n${content.substring(0, 2000)}`
        }
      ],
    });

    return response.choices[0].message?.content || ''
  } catch (error) {
    console.error('Error generating summary:', error)
    // Fallback: return first few sentences
    const sentences = content.split('.').slice(0, 3).join('.')
    return sentences || 'Summary generation failed.'
  }
}

export interface QuizQuestion {
  type: 'mcq' | 'truefalse' | 'shortanswer'
  question: string
  options?: string[]
  correctAnswer: string
  explanation: string
}

export async function generateQuiz(content: string, count: number = 5): Promise<QuizQuestion[]> {
  try {
    if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === 'gsk_6iDxi2WJYAhixdOfHmU9WGdyb3FYPCS5TqFU7jv9B1PwYLdxMz5Dgroq') {
      // Generate demo quiz questions from content
      const sentences = content.split('.').filter(s => s.trim().length > 10)
      const questions: QuizQuestion[] = []
      
      for (let i = 0; i < Math.min(count, sentences.length); i++) {
        const sent = sentences[i].trim()
        questions.push({
          type: i % 3 === 0 ? 'mcq' : i % 3 === 1 ? 'truefalse' : 'shortanswer',
          question: `Based on the text, what do you know about: "${sent.substring(0, 50)}..."?`,
          options: i % 3 === 0 ? ['Option A', 'Option B', 'Option C', 'Option D'] : undefined,
          correctAnswer: i % 3 === 0 ? 'Option A' : i % 3 === 1 ? 'true' : 'According to the text',
          explanation: 'This is based on the uploaded document content.'
        })
      }
      return questions
    }

    const client = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });

    const response = await client.chat.completions.create({
      model: "mixtral-8x7b-32768",
      max_tokens: 2048,
      messages: [
        {
          role: "user",
          content: `Generate exactly ${count} quiz questions from this content. Mix MCQ, true/false, and short answer types.

Return ONLY valid JSON in this format:
{"questions": [{"type": "mcq", "question": "What is?", "options": ["A", "B", "C", "D"], "correctAnswer": "A", "explanation": "Because..."}, {"type": "truefalse", "question": "Is it true?", "correctAnswer": "true", "explanation": "..."}]}

Content to create questions from:
${content.substring(0, 1500)}`
        }
      ],
    });

    const text = response.choices[0].message?.content || ''
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[0])
        return parsed.questions || []
      } catch (e) {
        console.error('Failed to parse quiz JSON:', e)
        return []
      }
    }
    return []
  } catch (error) {
    console.error('Error generating quiz:', error)
    return []
  }
}

export async function generateRecommendations(
  _userAnswers: any[],
  quizScore: number
): Promise<string[]> {
  try {
    if (!process.env.GROQ_API_KEY) {
      return []
    }

    const client = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });

    const response = await client.chat.completions.create({
      model: "mixtral-8x7b-32768",
      max_tokens: 256,
      messages: [
        {
          role: "user",
          content: `Based on a ${quizScore}% quiz score, suggest 3 specific topics to review. Return ONLY a JSON array: ["topic1", "topic2", "topic3"]`
        }
      ],
    });

    const text = response.choices[0].message?.content || ''
    const jsonMatch = text.match(/\[[\s\S]*\]/)
    
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0])
      } catch (e) {
        console.error('Failed to parse recommendations JSON:', e)
        return []
      }
    }
    return []
  } catch (error) {
    console.error('Error generating recommendations:', error)
    return []
  }
}
