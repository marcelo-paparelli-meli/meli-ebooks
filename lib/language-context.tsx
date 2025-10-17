"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Locale = "pt" | "es"

interface Translations {
  locale: Locale
  searchPlaceholder: string
  aiPowered: string
  heroTitle: string
  heroSubtitle: string
  exploreNow: string
  learnMore: string
  aiSummaries: string
  aiSummariesDesc: string
  smartRecommendations: string
  smartRecommendationsDesc: string
  meliPlus: string
  meliPlusDesc: string
  trending: string
  trendingDesc: string
  viewAll: string
  hot: string
  categories: string
  about: string
  aboutDesc: string
  help: string
  howItWorks: string
  faq: string
  support: string
  legal: string
  terms: string
  privacy: string
  followUs: string
  allRights: string
  back: string
  aiEnhanced: string
  buyNow: string
  readSample: string
  pages: string
  reviews: string
  audiobook: string
  duration: string
  description: string
  aiSummary: string
  aboutAuthor: string
  authorBio: string
  aiAssistant: string
  aiAssistantDesc: string
  openChat: string
  close: string
  chooseSummaryType: string
  summaryTypeDesc: string
  quickSummary: string
  quickSummaryDesc: string
  detailedSummary: string
  detailedSummaryDesc: string
  mainThemes: string
  mainThemesDesc: string
  generating: string
  aiGeneratedSummary: string
  chatWelcome: string
  chatPlaceholder: string
  cart: string
  addToCart: string
  itemsInCart: string
}

const translations: Record<Locale, Translations> = {
  pt: {
    locale: "pt",
    searchPlaceholder: "Buscar em E-books",
    aiPowered: "Powered by IA",
    heroTitle: "Descubra sua próxima leitura com inteligência artificial",
    heroSubtitle: "Resumos inteligentes, recomendações personalizadas e chat de leitura em português e espanhol",
    exploreNow: "Explorar Agora",
    learnMore: "Saiba Mais",
    aiSummaries: "Resumos Automáticos",
    aiSummariesDesc: "IA gera resumos personalizados",
    smartRecommendations: "Recomendações Inteligentes",
    smartRecommendationsDesc: "Baseadas no seu perfil",
    meliPlus: "Benefícios Meli+",
    meliPlusDesc: "Créditos e descontos exclusivos",
    trending: "Em Alta",
    trendingDesc: "Os livros mais populares do momento",
    viewAll: "Ver Todos",
    hot: "QUENTE",
    categories: "Categorias",
    about: "Sobre",
    aboutDesc: "Meli-Ebooks é a plataforma de leitura digital mais inteligente e acessível da América Latina.",
    help: "Ajuda",
    howItWorks: "Como Funciona",
    faq: "Perguntas Frequentes",
    support: "Suporte",
    legal: "Legal",
    terms: "Termos de Uso",
    privacy: "Privacidade",
    followUs: "Siga-nos",
    allRights: "Todos os direitos reservados",
    back: "Voltar",
    aiEnhanced: "Aprimorado por IA",
    buyNow: "Comprar Agora",
    readSample: "Ler Amostra",
    pages: "páginas",
    reviews: "avaliações",
    audiobook: "Audiolivro Disponível",
    duration: "Duração",
    description: "Descrição",
    aiSummary: "Resumo IA",
    aboutAuthor: "Sobre o Autor",
    authorBio:
      "Dan Brown é um autor americano conhecido por seus thrillers que combinam história, arte, códigos e teoria da conspiração. Seus livros venderam mais de 200 milhões de cópias em todo o mundo.",
    aiAssistant: "Assistente de Leitura IA",
    aiAssistantDesc: "Faça perguntas sobre o livro em português ou espanhol",
    openChat: "Abrir Chat",
    close: "Fechar",
    chooseSummaryType: "Escolha o tipo de resumo",
    summaryTypeDesc: "Nossa IA pode gerar diferentes tipos de resumos para ajudá-lo a conhecer melhor o livro",
    quickSummary: "Resumo Rápido",
    quickSummaryDesc: "Pontos principais em bullets",
    detailedSummary: "Visão Geral",
    detailedSummaryDesc: "Resumo detalhado sem spoilers",
    mainThemes: "Temas Principais",
    mainThemesDesc: "Temas e estilo de escrita",
    generating: "Gerando resumo com IA...",
    aiGeneratedSummary: "Resumo Gerado por IA",
    chatWelcome:
      "Olá! Sou seu assistente de leitura inteligente. Posso responder perguntas sobre este livro, recomendar títulos similares e ajudá-lo a decidir se este livro é para você. Como posso ajudar?",
    chatPlaceholder: "Digite sua pergunta...",
    cart: "Carrinho",
    addToCart: "Adicionar no Carrinho",
    itemsInCart: "itens no carrinho",
  },
  es: {
    locale: "es",
    searchPlaceholder: "Buscar en E-books",
    aiPowered: "Powered by IA",
    heroTitle: "Descubre tu próxima lectura con inteligencia artificial",
    heroSubtitle: "Resúmenes inteligentes, recomendaciones personalizadas y chat de lectura en portugués y español",
    exploreNow: "Explorar Ahora",
    learnMore: "Saber Más",
    aiSummaries: "Resúmenes Automáticos",
    aiSummariesDesc: "IA genera resúmenes personalizados",
    smartRecommendations: "Recomendaciones Inteligentes",
    smartRecommendationsDesc: "Basadas en tu perfil",
    meliPlus: "Beneficios Meli+",
    meliPlusDesc: "Créditos y descuentos exclusivos",
    trending: "Tendencias",
    trendingDesc: "Los libros más populares del momento",
    viewAll: "Ver Todos",
    hot: "POPULAR",
    categories: "Categorías",
    about: "Acerca de",
    aboutDesc: "Meli-Ebooks es la plataforma de lectura digital más inteligente y accesible de América Latina.",
    help: "Ayuda",
    howItWorks: "Cómo Funciona",
    faq: "Preguntas Frecuentes",
    support: "Soporte",
    legal: "Legal",
    terms: "Términos de Uso",
    privacy: "Privacidad",
    followUs: "Síguenos",
    allRights: "Todos los derechos reservados",
    back: "Volver",
    aiEnhanced: "Mejorado por IA",
    buyNow: "Comprar Ahora",
    readSample: "Leer Muestra",
    pages: "páginas",
    reviews: "reseñas",
    audiobook: "Audiolibro Disponible",
    duration: "Duración",
    description: "Descripción",
    aiSummary: "Resumen IA",
    aboutAuthor: "Sobre el Autor",
    authorBio:
      "Dan Brown es un autor estadounidense conocido por sus thrillers que combinan historia, arte, códigos y teoría de la conspiración. Sus libros han vendido más de 200 millones de copias en todo el mundo.",
    aiAssistant: "Asistente de Lectura IA",
    aiAssistantDesc: "Haz preguntas sobre el libro en portugués o español",
    openChat: "Abrir Chat",
    close: "Cerrar",
    chooseSummaryType: "Elige el tipo de resumen",
    summaryTypeDesc: "Nuestra IA puede generar diferentes tipos de resúmenes para ayudarte a conocer mejor el libro",
    quickSummary: "Resumen Rápido",
    quickSummaryDesc: "Puntos principales en bullets",
    detailedSummary: "Visión General",
    detailedSummaryDesc: "Resumen detallado sin spoilers",
    mainThemes: "Temas Principales",
    mainThemesDesc: "Temas y estilo de escritura",
    generating: "Generando resumen con IA...",
    aiGeneratedSummary: "Resumen Generado por IA",
    chatWelcome:
      "¡Hola! Soy tu asistente de lectura inteligente. Puedo responder preguntas sobre este libro, recomendar títulos similares y ayudarte a decidir si este libro es para ti. ¿Cómo puedo ayudarte?",
    chatPlaceholder: "Escribe tu pregunta...",
    cart: "Carrito",
    addToCart: "Agregar al Carrito",
    itemsInCart: "artículos en el carrito",
  },
}

interface LanguageContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: Translations
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("pt")

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: translations[locale] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider")
  }
  return context
}
