"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Send, Sparkles } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

interface AIChatProps {
  bookTitle: string
}

interface Message {
  role: "user" | "assistant"
  content: string
}

export function AIChat({ bookTitle }: AIChatProps) {
  const { t } = useLanguage()
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: t.chatWelcome,
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  const responses = {
    pt: {
      genre:
        "Este livro pertence ao gênero de thriller e suspense, com elementos de mistério histórico e teoria da conspiração.",
      characters:
        "Os personagens principais são Robert Langdon, professor de simbologia, e Sophie Neveu, criptógrafa. Eles trabalham juntos para desvendar os mistérios deixados pelo curador assassinado.",
      recommendation:
        'Se você gostou deste livro, recomendo "Anjos e Demônios" também de Dan Brown, "O Nome da Rosa" de Umberto Eco, e "A Última Templária" de Raymond Khoury.',
      default:
        "Essa é uma ótima pergunta! Este livro combina elementos de história, arte e mistério de forma única. Posso ajudar com mais alguma informação específica?",
    },
    es: {
      genre:
        "Este libro pertenece al género de thriller y suspenso, con elementos de misterio histórico y teoría de la conspiración.",
      characters:
        "Los personajes principales son Robert Langdon, profesor de simbología, y Sophie Neveu, criptógrafa. Trabajan juntos para desentrañar los misterios dejados por el curador asesinado.",
      recommendation:
        'Si te gustó este libro, recomiendo "Ángeles y Demonios" también de Dan Brown, "El Nombre de la Rosa" de Umberto Eco, y "La Última Templaria" de Raymond Khoury.',
      default:
        "¡Esa es una gran pregunta! Este libro combina elementos de historia, arte y misterio de forma única. ¿Puedo ayudarte con alguna información específica?",
    },
  }

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = { role: "user", content: input }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const locale = t.locale as "pt" | "es"
      let response = responses[locale].default

      if (
        input.toLowerCase().includes("gênero") ||
        input.toLowerCase().includes("género") ||
        input.toLowerCase().includes("tipo")
      ) {
        response = responses[locale].genre
      } else if (input.toLowerCase().includes("personag") || input.toLowerCase().includes("character")) {
        response = responses[locale].characters
      } else if (input.toLowerCase().includes("recomend") || input.toLowerCase().includes("similar")) {
        response = responses[locale].recommendation
      }

      const assistantMessage: Message = { role: "assistant", content: response }
      setMessages((prev) => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1000)
  }

  return (
    <div className="space-y-4 mt-4">
      <div className="h-80 overflow-y-auto space-y-4 p-4 bg-muted/30 rounded-lg">
        {messages.map((message, index) => (
          <div key={index} className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}>
            {message.role === "assistant" && (
              <div className="h-8 w-8 rounded-full bg-[#002F6C] flex items-center justify-center flex-shrink-0">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
            )}
            <Card className={`max-w-[80%] ${message.role === "user" ? "bg-[#FFE600]" : "bg-white"}`}>
              <div className="p-3">
                <p className="text-sm text-pretty">{message.content}</p>
              </div>
            </Card>
            {message.role === "user" && (
              <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-semibold">U</span>
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-3">
            <div className="h-8 w-8 rounded-full bg-[#002F6C] flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <Card className="bg-white">
              <div className="p-3">
                <div className="flex gap-1">
                  <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" />
                  <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:0.2s]" />
                  <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <Input
          placeholder={t.chatPlaceholder}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
          className="flex-1"
        />
        <Button onClick={handleSend} className="bg-[#002F6C] text-white hover:bg-[#002F6C]/90" disabled={isTyping}>
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
