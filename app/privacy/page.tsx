import fs from 'fs'
import path from 'path'
import ReactMarkdown from 'react-markdown'

export const metadata = {
  title: 'Privacy Policy — IBB Log',
}

export default function PrivacyPage() {
  const content = fs.readFileSync(path.join(process.cwd(), 'content/privacy.md'), 'utf-8')

  return (
    <main className="max-w-2xl mx-auto px-6 py-16">
      <article className="prose prose-invert prose-sm">
        <ReactMarkdown>{content}</ReactMarkdown>
      </article>
    </main>
  )
}
