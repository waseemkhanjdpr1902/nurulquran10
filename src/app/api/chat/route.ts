import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const key = process.env.ANTHROPIC_API_KEY
  if (!key || key === 'your_key_here') {
    return NextResponse.json({ reply: "The AI assistant needs an ANTHROPIC_API_KEY in Vercel environment variables. All other features work without it!" })
  }
  try {
    const { message, history } = await req.json()
    const messages = [...(history||[]).slice(-6), { role:'user', content: message }]
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method:'POST',
      headers:{ 'Content-Type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01' },
      body: JSON.stringify({
        model:'claude-sonnet-4-20250514', max_tokens:1024,
        system:`You are NurulQuran's Islamic AI guide. Help users understand the Quran, Hadith, Islamic history and principles. Be warm and knowledgeable. Add ﷺ after Prophet Muhammad's name. Cite Surah/verse numbers when quoting Quran.`,
        messages
      })
    })
    if (!res.ok) throw new Error('API error ' + res.status)
    const data = await res.json()
    return NextResponse.json({ reply: data.content?.[0]?.text || 'Please try again.' })
  } catch(e:any) {
    return NextResponse.json({ error: e.message }, { status:500 })
  }
}
