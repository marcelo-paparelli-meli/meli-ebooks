"use client"

import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"
import { Globe } from "lucide-react"

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage()

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setLocale(locale === "pt" ? "es" : "pt")}
      className="border-[#002F6C]/20"
    >
      <Globe className="h-4 w-4 mr-2" />
      {locale === "pt" ? "PT" : "ES"}
    </Button>
  )
}
