export async function extractPdfText(filePath: string): Promise<string> {
  try {
    // For local development, return sample text
    const fs = await import('fs').then(m => m.promises)
    try {
      const content = await fs.readFile(filePath, 'utf-8')
      return content
    } catch {
      return "Sample document content for demonstration purposes."
    }
  } catch (error) {
    console.error('Error extracting PDF text:', error)
    return "Unable to extract text from document."
  }
}

export async function extractPdfTextClient(file: File): Promise<string> {
  try {
    const text = await file.text()
    return text
  } catch {
    return "Unable to read file content."
  }
}
