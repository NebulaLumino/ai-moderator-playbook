'use client'
import { useState } from 'react'
export default function Home() {
  const [platformType, setPlatformType] = useState('Forum')
  const [communitySize, setCommunitySize] = useState('')
  const [modTeam, setModTeam] = useState('')
  const [issues, setIssues] = useState('')
  const [responseTime, setResponseTime] = useState('')
  const [escalation, setEscalation] = useState('')
  const [output, setOutput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const generate = async () => {
    if (!communitySize.trim()) { setError('Enter community size'); return }
    setIsLoading(true); setError('')
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ platformType, communitySize, modTeam, issues, responseTime, escalation }) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setOutput(data.output)
    } catch (e: any) { setError(e.message) } finally { setIsLoading(false) }
  }
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-white/10"><div className="max-w-3xl mx-auto px-4 py-4"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center"><svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg></div><div><h1 className="text-xl font-semibold text-white">AI Moderator Playbook Generator</h1><p className="text-xs text-slate-400">Comprehensive moderation guides and response scripts</p></div></div></div></header>
      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-surface rounded-xl p-6 border border-white/5 space-y-4 mb-6">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-slate-300 mb-2">Platform Type</label><select value={platformType} onChange={e=>setPlatformType(e.target.value)} className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white"><option>Forum</option><option>Discord</option><option>Social Community</option><option>Membership Site</option></select></div>
            <div><label className="block text-sm font-medium text-slate-300 mb-2">Community Size</label><input value={communitySize} onChange={e=>setCommunitySize(e.target.value)} placeholder="e.g., 5,000 members, 50K monthly visitors" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-slate-300 mb-2">Moderation Team Size</label><input value={modTeam} onChange={e=>setModTeam(e.target.value)} placeholder="e.g., 3 volunteer mods, 2 paid staff" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
            <div><label className="block text-sm font-medium text-slate-300 mb-2">Response Time Requirement</label><input value={responseTime} onChange={e=>setResponseTime(e.target.value)} placeholder="e.g., Within 2 hours for urgent" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          </div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Common Issue Types</label><textarea value={issues} onChange={e=>setIssues(e.target.value)} rows={2} placeholder="e.g., Spam, harassment, misinformation, copyright violations, off-topic posts" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Escalation Paths</label><input value={escalation} onChange={e=>setEscalation(e.target.value)} placeholder="e.g., Volunteer mod → Senior mod → Admin → Legal" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          <button onClick={generate} disabled={isLoading} className="w-full py-3 bg-primary hover:bg-primary/90 disabled:opacity-50 text-white rounded-lg font-medium">{isLoading ? 'Generating...' : 'Generate Moderator Playbook'}</button>
          {error && <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-sm text-red-400">{error}</div>}
        </div>
        {output && <div className="bg-surface rounded-xl p-6 border border-white/5"><h3 className="text-lg font-semibold text-white mb-4">Your Moderator Playbook</h3><pre className="whitespace-pre-wrap text-sm text-slate-300">{output}</pre></div>}
      </main>
      <footer className="border-t border-white/10 mt-12"><div className="max-w-3xl mx-auto px-4 py-6 text-center text-xs text-slate-500">AI Moderator Playbook Generator • Powered by DeepSeek</div></footer>
    </div>
  )
}
