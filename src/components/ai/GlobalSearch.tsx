"use client"

import * as React from "react"
import { Search, User, Layers, CheckSquare, MessageSquare, Sparkles, Command } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { genAISearch, GenAISearchOutput } from "@/ai/flows/gen-ai-global-search"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"

export function GlobalSearch() {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [results, setResults] = React.useState<GenAISearchOutput | null>(null)
  const [loading, setLoading] = React.useState(false)

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const handleSearch = async (val: string) => {
    setQuery(val)
    if (val.length < 2) {
      setResults(null)
      return
    }
    setLoading(true)
    try {
      const data = await genAISearch({ query: val })
      setResults(data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const hasResults = results && (
    results.users.length > 0 || 
    results.projects.length > 0 || 
    results.tasks.length > 0 || 
    results.messages.length > 0
  )

  return (
    <>
      <button 
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg border bg-muted/30 text-muted-foreground hover:bg-muted/50 transition-colors w-64 text-sm"
      >
        <Search className="h-4 w-4" />
        <span>Search TeamFlow...</span>
        <kbd className="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[650px] p-0 gap-0 overflow-hidden bg-background">
          <div className="flex items-center border-b px-4">
            <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
            <Input 
              autoFocus
              className="flex h-12 w-full rounded-md bg-transparent py-3 text-sm outline-none border-none focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Type to search (AI-powered)..."
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
            />
            {loading && <Sparkles className="h-4 w-4 animate-pulse text-primary" />}
          </div>
          
          <ScrollArea className="max-h-[450px] overflow-y-auto">
            {loading && (
              <div className="p-8 text-center text-muted-foreground space-y-2">
                <Sparkles className="h-8 w-8 mx-auto animate-spin mb-2 text-primary" />
                <p className="font-medium">Thinking...</p>
                <p className="text-xs opacity-70">Semantic search is analyzing your workspace</p>
              </div>
            )}

            {!loading && query.length > 0 && !hasResults && (
              <div className="p-12 text-center text-muted-foreground">
                <p>No results found for "{query}"</p>
              </div>
            )}

            {!loading && !query && (
              <div className="p-8 text-center text-muted-foreground">
                <Command className="h-10 w-10 mx-auto mb-4 opacity-20" />
                <p className="text-sm font-medium">Global Semantic Search</p>
                <p className="text-xs mt-1">Search for people, projects, tasks, or even message content using natural language.</p>
              </div>
            )}

            {!loading && results && (
              <div className="p-2 pb-6 space-y-4">
                {results.users.length > 0 && (
                  <div>
                    <h3 className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">People</h3>
                    <div className="space-y-1">
                      {results.users.map(u => (
                        <div key={u.id} className="flex items-center gap-3 px-4 py-2 hover:bg-accent rounded-lg cursor-pointer group">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <User className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">{u.name}</p>
                            <p className="text-xs text-muted-foreground">{u.role} • {u.status}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {results.projects.length > 0 && (
                  <div>
                    <h3 className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Projects</h3>
                    <div className="space-y-1">
                      {results.projects.map(p => (
                        <div key={p.id} className="flex items-center gap-3 px-4 py-2 hover:bg-accent rounded-lg cursor-pointer">
                          <div className="h-8 w-8 rounded bg-secondary/10 flex items-center justify-center">
                            <Layers className="h-4 w-4 text-secondary" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">{p.name}</p>
                            <p className="text-xs text-muted-foreground line-clamp-1">{p.description}</p>
                          </div>
                          <Badge variant="outline" className="ml-auto text-[10px]">{p.status}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {results.tasks.length > 0 && (
                  <div>
                    <h3 className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tasks</h3>
                    <div className="space-y-1">
                      {results.tasks.map(t => (
                        <div key={t.id} className="flex items-center gap-3 px-4 py-2 hover:bg-accent rounded-lg cursor-pointer">
                          <div className="h-8 w-8 rounded bg-chart-4/10 flex items-center justify-center">
                            <CheckSquare className="h-4 w-4 text-chart-4" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">{t.name}</p>
                            <p className="text-xs text-muted-foreground line-clamp-1">{t.description}</p>
                          </div>
                          <Badge className="ml-2 text-[10px]" variant={t.priority === 'High' ? 'destructive' : 'secondary'}>{t.priority}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {results.messages.length > 0 && (
                  <div>
                    <h3 className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Messages</h3>
                    <div className="space-y-1">
                      {results.messages.map(m => (
                        <div key={m.id} className="flex items-center gap-3 px-4 py-2 hover:bg-accent rounded-lg cursor-pointer">
                          <div className="h-8 w-8 rounded bg-chart-5/10 flex items-center justify-center">
                            <MessageSquare className="h-4 w-4 text-chart-5" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm line-clamp-2 text-muted-foreground italic">"{m.content}"</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  )
}