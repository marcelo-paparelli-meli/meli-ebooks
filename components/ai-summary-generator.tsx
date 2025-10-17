"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, Loader2 } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

interface AISummaryGeneratorProps {
  bookTitle: string
}

export function AISummaryGenerator({ bookTitle }: AISummaryGeneratorProps) {
  const { t } = useLanguage()
  const [summaryType, setSummaryType] = useState<"quick" | "detailed" | "themes" | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const summaries = {
    quick: {
      pt: "• Mistério envolvendo assassinato no Louvre\n• Busca por segredos da Igreja Católica\n• Códigos e símbolos de Leonardo da Vinci\n• Conspiração milenar do Priorado de Sião\n• Revelações sobre o Santo Graal",
      es: "• Misterio que involucra asesinato en el Louvre\n• Búsqueda de secretos de la Iglesia Católica\n• Códigos y símbolos de Leonardo da Vinci\n• Conspiración milenaria del Priorato de Sión\n• Revelaciones sobre el Santo Grial",
    },
    detailed: {
      pt: "Robert Langdon, professor de simbologia de Harvard, é chamado ao Louvre após o assassinato do curador Jacques Saunière. Junto com a criptógrafa Sophie Neveu, neta da vítima, Langdon descobre uma série de pistas deixadas pelo curador antes de morrer. A investigação os leva a uma jornada através da história da arte, religião e sociedades secretas, revelando uma conspiração milenar para proteger o segredo do Santo Graal. O livro combina suspense, história e teoria da conspiração em uma narrativa envolvente que questiona dogmas religiosos estabelecidos.",
      es: "Robert Langdon, profesor de simbología de Harvard, es llamado al Louvre tras el asesinato del curador Jacques Saunière. Junto con la criptógrafa Sophie Neveu, nieta de la víctima, Langdon descubre una serie de pistas dejadas por el curador antes de morir. La investigación los lleva a un viaje a través de la historia del arte, religión y sociedades secretas, revelando una conspiración milenaria para proteger el secreto del Santo Grial. El libro combina suspenso, historia y teoría de la conspiración en una narrativa envolvente que cuestiona dogmas religiosos establecidos.",
    },
    themes: {
      pt: "🔍 Temas Principais:\n\n• Religião vs. Ciência: Conflito entre fé e razão\n• Poder e Conspiração: Sociedades secretas e controle da informação\n• Arte e Simbolismo: Códigos ocultos em obras de arte\n• Feminino Sagrado: Papel da mulher na história religiosa\n• Verdade Histórica: Questionamento de narrativas oficiais\n\n📖 Estilo: Thriller de ritmo acelerado com elementos históricos e religiosos",
      es: "🔍 Temas Principales:\n\n• Religión vs. Ciencia: Conflicto entre fe y razón\n• Poder y Conspiración: Sociedades secretas y control de información\n• Arte y Simbolismo: Códigos ocultos en obras de arte\n• Femenino Sagrado: Papel de la mujer en la historia religiosa\n• Verdad Histórica: Cuestionamiento de narrativas oficiales\n\n📖 Estilo: Thriller de ritmo acelerado con elementos históricos y religiosos",
    },
  }

  const handleGenerate = (type: "quick" | "detailed" | "themes") => {
    setIsGenerating(true)
    setSummaryType(null)

    // Simulate AI generation
    setTimeout(() => {
      setSummaryType(type)
      setIsGenerating(false)
    }, 1500)
  }

  return (
    <div className="space-y-4">
      <Card className="border-[#FFE600] bg-[#FFE600]/5">
        <CardContent className="p-6">
          <div className="flex items-start gap-3 mb-4">
            <Sparkles className="h-5 w-5 text-[#002F6C] mt-1" />
            <div>
              <h3 className="font-semibold text-[#002F6C] mb-2">{t.chooseSummaryType}</h3>
              <p className="text-sm text-muted-foreground text-pretty">{t.summaryTypeDesc}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Button
              variant="outline"
              className="h-auto py-4 flex-col gap-2 border-[#002F6C]/20 hover:bg-[#FFE600]/20 hover:border-[#002F6C] bg-transparent"
              onClick={() => handleGenerate("quick")}
              disabled={isGenerating}
            >
              <span className="font-semibold">{t.quickSummary}</span>
              <span className="text-xs text-muted-foreground text-center">{t.quickSummaryDesc}</span>
            </Button>

            <Button
              variant="outline"
              className="h-auto py-4 flex-col gap-2 border-[#002F6C]/20 hover:bg-[#FFE600]/20 hover:border-[#002F6C] bg-transparent"
              onClick={() => handleGenerate("detailed")}
              disabled={isGenerating}
            >
              <span className="font-semibold">{t.detailedSummary}</span>
              <span className="text-xs text-muted-foreground text-center">{t.detailedSummaryDesc}</span>
            </Button>

            <Button
              variant="outline"
              className="h-auto py-4 flex-col gap-2 border-[#002F6C]/20 hover:bg-[#FFE600]/20 hover:border-[#002F6C] bg-transparent"
              onClick={() => handleGenerate("themes")}
              disabled={isGenerating}
            >
              <span className="font-semibold">{t.mainThemes}</span>
              <span className="text-xs text-muted-foreground text-center">{t.mainThemesDesc}</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {isGenerating && (
        <Card>
          <CardContent className="p-8 flex flex-col items-center justify-center gap-4">
            <Loader2 className="h-8 w-8 animate-spin text-[#002F6C]" />
            <p className="text-sm text-muted-foreground">{t.generating}</p>
          </CardContent>
        </Card>
      )}

      {summaryType && !isGenerating && (
        <Card className="border-[#002F6C]/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-[#002F6C]" />
              <h4 className="font-semibold text-[#002F6C]">{t.aiGeneratedSummary}</h4>
            </div>
            <div className="prose prose-sm max-w-none">
              <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                {summaries[summaryType][t.locale as "pt" | "es"]}
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
