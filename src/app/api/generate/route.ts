import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
const openai = new OpenAI({ apiKey: process.env.DEEPSEEK_API_KEY || 'sk-48987c1a1dc246ecb1b52a01647e8b16', baseURL: process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com/v1' })
export async function POST(request: NextRequest) {
  try {
    const { platformType, communitySize, modTeam, issues, responseTime, escalation } = await request.json()
    if (!communitySize) return NextResponse.json({ error: 'Community size required' }, { status: 400 })
    const completion = await openai.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'system', content: 'You are an expert community operations manager. Generate detailed moderator playbooks with situation-specific response scripts, escalation trees, and shift coverage guidelines.' },
        { role: 'user', content: `Generate a moderator playbook.\n\nPlatform: ${platformType}\nCommunity Size: ${communitySize}\nModeration Team: ${modTeam || 'Not specified'}\nCommon Issues: ${issues || 'Spam, harassment, misinformation'}\nResponse Time: ${responseTime || 'Within 4 hours'}\nEscalation Path: ${escalation || 'Mod → Senior Mod → Admin'}\n\nProvide:\n1. Situation-specific response scripts\n2. Escalation decision trees\n3. Ban/mute reason templates\n4. Community tone guidance\n5. Positive engagement strategies\n6. Shift coverage guidelines` }],
      temperature: 0.7, max_tokens: 2500,
    })
    const response = completion.choices[0]?.message?.content
    if (!response) return NextResponse.json({ error: 'No response' }, { status: 500 })
    return NextResponse.json({ output: response })
  } catch (error) { return NextResponse.json({ error: 'Failed' }, { status: 500 }) }
}
