"use client"

import * as React from 'react'
import { Sparkles, RefreshCcw } from 'lucide-react'
import { genAITeamPulseSummary } from '@/ai/flows/gen-ai-team-pulse-summary'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const eventHistory = `
- Sarah (Manager) updated the TeamFlow Redesign progress to 65%.
- Marcus (Developer) completed the API Auth skeleton.
- Elena (Designer) uploaded 3 new UI kits for the mobile dashboard.
- David (QA) found 2 high priority bugs in the project board view.
- Jessica (Marketing) scheduled the Q3 strategy meeting for tomorrow.
- Marcus is currently away, but finished his morning tasks early.
- The 'Marketing Site Update' project is nearing completion (88%).
`;

export function TeamPulse() {
  const [summary, setSummary] = React.useState<string>("")
  const [loading, setLoading] = React.useState(false)

  const fetchSummary = async () => {
    setLoading(true)
    try {
      const result = await genAITeamPulseSummary({ eventHistory })
      setSummary(result.summary)
    } catch (error) {
      console.error(error)
      setSummary("Failed to generate team pulse. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => {
    fetchSummary()
  }, [])

  return (
    <Card className="border-none shadow-lg bg-gradient-to-br from-primary/10 via-background to-secondary/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
        <Sparkles className="h-32 w-32" />
      </div>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-headline flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Team Pulse
          </CardTitle>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 hover:bg-primary/20" 
            onClick={fetchSummary}
            disabled={loading}
          >
            <RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">AI-generated overview of the last 24 hours</p>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-2 py-4">
            <div className="h-4 bg-primary/10 rounded animate-pulse w-full"></div>
            <div className="h-4 bg-primary/10 rounded animate-pulse w-[90%]"></div>
            <div className="h-4 bg-primary/10 rounded animate-pulse w-[95%]"></div>
          </div>
        ) : (
          <div className="text-sm leading-relaxed text-foreground/80 font-medium">
            {summary || "Click refresh to generate your team pulse summary."}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
