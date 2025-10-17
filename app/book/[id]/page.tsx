"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import {
  ArrowLeft,
  Play,
  Pause,
  BookOpen,
  Sparkles,
  MessageCircle,
  Share2,
  Heart,
  ShoppingCart,
  Menu,
  Search,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { AISummaryGenerator } from "@/components/ai-summary-generator"
import { AIChat } from "@/components/ai-chat"
import { useLanguage } from "@/lib/language-context"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useCart } from "@/lib/cart-context"

export default function BookDetail() {
  const { t } = useLanguage()
  const { addToCart, itemCount } = useCart()
  const params = useParams()
  const [isPlaying, setIsPlaying] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  // Mock data baseado no ID da URL
  const books = {
    1: {
      id: 1,
      title: "O Código da Vinci",
      author: "Dan Brown",
      price: 24.9,
      originalPrice: 39.9,
      cover: "/o-codigo-da-vinci-book-cover.jpg",
      category: "Ficção",
      pages: 432,
      publisher: "Arqueiro",
      year: 2004,
      rating: 4.5,
      reviews: 1234,
      description:
        "Um assassinato no Museu do Louvre traz à tona uma sinistra conspiração para revelar um segredo que foi protegido por uma sociedade secreta desde os tempos de Jesus Cristo. A vítima é o respeitado curador do museu, Jacques Saunière, um dos líderes dessa antiga fraternidade, o Priorado de Sião, que já teve como membros Leonardo da Vinci, Victor Hugo e Isaac Newton.",
      hasAudiobook: true,
      audioDuration: "18h 30min",
    },
    2: {
      id: 2,
      title: "Harry Potter e a Pedra Filosofal",
      author: "J.K. Rowling",
      price: 19.9,
      originalPrice: 29.9,
      cover: "/harry-potter-book-cover.jpg",
      category: "Fantasia",
      pages: 264,
      publisher: "Rocco",
      year: 1997,
      rating: 4.8,
      reviews: 2567,
      description:
        "Harry Potter nunca havia ouvido falar de Hogwarts até o momento em que as cartas começam a aparecer no capacho do número 4 da rua dos Alfeneiros. Endereçadas com um 'H. Potter' escrito a tinta verde esmeralda em pergaminho amarelado com um selo de lacre roxo, elas são rapidamente confiscadas por seus tios assustadoramente normais. E então, no seu décimo primeiro aniversário, um gigante de olhos negros chamado Rubeus Hagrid entra estrepitosamente e conta tudo sobre Hogwarts, magia e o bebê que sobreviveu ao ataque do bruxo das trevas, Voldemort.",
      hasAudiobook: true,
      audioDuration: "8h 33min",
    },
    3: {
      id: 3,
      title: "O Poder do Hábito",
      author: "Charles Duhigg",
      price: 22.9,
      originalPrice: 32.9,
      cover: "/o-poder-do-habito-book-cover.jpg",
      category: "Autoajuda",
      pages: 408,
      publisher: "Objetiva",
      year: 2012,
      rating: 4.6,
      reviews: 1890,
      description:
        "Durante os últimos dois anos, uma jovem transformou quase todos os aspectos de sua vida. Parou de fumar, correu uma maratona e foi promovida. Em um laboratório, neurologistas descobriram que os padrões dentro do cérebro dela mudaram de forma fundamental. Charles Duhigg explica por que algumas pessoas e empresas têm tanta dificuldade para mudar, enquanto outras parecem fazer isso da noite para o dia.",
      hasAudiobook: true,
      audioDuration: "10h 15min",
    },
    4: {
      id: 4,
      title: "A Culpa é das Estrelas",
      author: "John Green",
      price: 16.9,
      originalPrice: 24.9,
      cover: "/a-culpa-e-das-estrelas-book-cover.jpg",
      category: "Romance",
      pages: 288,
      publisher: "Intrínseca",
      year: 2012,
      rating: 4.7,
      reviews: 3456,
      description:
        "Hazel Grace Lancaster é uma adolescente de 16 anos que sobrevive graças a uma droga milagrosa que detém a metástase em seus pulmões. Ela se considera uma granada, pronta para explodir a qualquer momento. Mas quando conhece Augustus Waters, um jovem charmoso que perdeu uma perna para o câncer, sua vida ganha novos significados e ela descobre que o amor pode ser mais forte que a morte.",
      hasAudiobook: true,
      audioDuration: "7h 14min",
    },
    5: {
      id: 5,
      title: "Sapiens: Uma Breve História da Humanidade",
      author: "Yuval Noah Harari",
      price: 19.9,
      originalPrice: 29.9,
      cover: "/sapiens-book-cover.png",
      category: "História",
      pages: 464,
      publisher: "L&PM",
      year: 2011,
      rating: 4.5,
      reviews: 2134,
      description:
        "O que possibilitou ao Homo sapiens subjugar as demais espécies? O que nos torna capazes das mais belas obras de arte, dos avanços científicos mais impensáveis e das mais horripilantes guerras? Yuval Noah Harari aborda de forma brilhante essas e outras questões da nossa evolução, investigando a biologia e a história para entender quem somos e como chegamos até aqui.",
      hasAudiobook: true,
      audioDuration: "15h 30min",
    },
    6: {
      id: 6,
      title: "O Pequeno Príncipe",
      author: "Antoine de Saint-Exupéry",
      price: 12.9,
      originalPrice: 18.9,
      cover: "/o-pequeno-principe-book-cover.jpg",
      category: "Infantil",
      pages: 96,
      publisher: "Agir",
      year: 1943,
      rating: 4.9,
      reviews: 4567,
      description:
        "Um piloto cai com seu avião no deserto do Saara e encontra um pequeno príncipe que habitava um asteroide. A partir daí, desenvolve-se uma trama poética e filosófica, cujo pano de fundo são os sentimentos mais puros da criança. O Pequeno Príncipe é uma obra universal que encanta leitores de todas as idades.",
      hasAudiobook: true,
      audioDuration: "1h 45min",
    },
  }

  // Obter ID da URL
  const bookId = parseInt(params.id as string) || 1
  const book = books[bookId as keyof typeof books] || books[1]

  const handleAddToCart = () => {
    addToCart({
      id: book.id,
      title: book.title,
      author: book.author,
      price: book.price,
      originalPrice: book.originalPrice,
      discount: Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100),
      cover: book.cover,
      type: "E-book",
      format: "PDF",
      pages: book.pages,
    })
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-50 bg-[#FFE600]">
        {/* Primeira linha: busca e ações principais */}
        <div className="border-b border-yellow-600/20">
          <div className="container mx-auto px-4 py-2.5">
            <div className="flex items-center gap-3">
              {/* Menu Hambúrguer + Logo */}
              <div className="flex items-center gap-3 shrink-0">
                <Button variant="ghost" size="icon" className="text-[#002F6C] hover:bg-[#002F6C]/10 h-9 w-9">
                  <Menu className="h-5 w-5" />
                </Button>
                <Link href="/" className="flex items-center gap-2">
                  <BookOpen className="h-7 w-7 text-[#002F6C]" />
                  <span className="text-lg font-bold text-[#002F6C] hidden sm:inline">Meli-Ebooks</span>
                </Link>
              </div>

              {/* Barra de Busca Centralizada */}
              <div className="flex-1 max-w-3xl mx-4">
                <div className="relative">
                  <Input
                    type="search"
                    placeholder="Buscar em E-books"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-4 pr-10 bg-white border-none rounded-sm shadow-sm h-9 text-sm placeholder:text-gray-500"
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute right-0 top-0 h-9 w-9 text-gray-400 hover:text-gray-600 hover:bg-transparent"
                  >
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Ações à direita */}
              <div className="flex items-center gap-1 shrink-0">
                {/* Carrinho de Compras */}
                <Link href="/cart">
                  <Button variant="ghost" size="icon" className="text-[#002F6C] relative hover:bg-[#002F6C]/10 h-9 w-9">
                    <ShoppingCart className="h-5 w-5" />
                    {itemCount > 0 && (
                      <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold">
                        {itemCount}
                      </span>
                    )}
                  </Button>
                </Link>

                {/* Seletor de Idioma */}
                <LanguageSwitcher />
              </div>
            </div>
          </div>
        </div>

        {/* Segunda linha: navegação */}
        <div className="bg-[#FFE600]">
          <div className="container mx-auto px-4 py-2">
            <nav className="flex items-center gap-6 text-sm overflow-x-auto scrollbar-hide">
              <Link href="#" className="text-[#002F6C] hover:text-[#002F6C]/70 whitespace-nowrap font-normal">
                Categorias
              </Link>
              <Link href="#" className="text-[#002F6C] hover:text-[#002F6C]/70 whitespace-nowrap">
                Ofertas
              </Link>
              <Link href="#" className="text-[#002F6C] hover:text-[#002F6C]/70 whitespace-nowrap">
                Lançamentos
              </Link>
              <Link href="#" className="text-[#002F6C] hover:text-[#002F6C]/70 whitespace-nowrap">
                Best Sellers
              </Link>
              <Link href="#" className="text-[#002F6C] hover:text-[#002F6C]/70 whitespace-nowrap">
                Audiolivros
              </Link>
              <Link
                href="#"
                className="text-[#002F6C] hover:text-[#002F6C]/70 whitespace-nowrap flex items-center gap-1"
              >
                Meli+
                <Badge className="bg-blue-500 text-white text-[10px] px-1 py-0 h-4">GRÁTIS</Badge>
              </Link>
              <div className="ml-auto flex items-center gap-4">
                <Link href="#" className="text-[#002F6C] hover:text-[#002F6C]/70 whitespace-nowrap text-xs">
                  Crie sua conta
                </Link>
                <Link href="#" className="text-[#002F6C] hover:text-[#002F6C]/70 whitespace-nowrap text-xs">
                  Entre
                </Link>
                <Link href="#" className="text-[#002F6C] hover:text-[#002F6C]/70 whitespace-nowrap text-xs">
                  Compras
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Book Details - Layout estilo Mercado Livre */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Book Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative bg-white rounded-lg border border-gray-200 p-4">
              <div className="aspect-[2/3] w-full max-w-md mx-auto">
                <img
                  src={book.cover || "/placeholder.svg"}
                  alt={book.title}
                  className="w-full h-full object-cover rounded-md"
                />
              </div>
              <Badge className="absolute top-6 left-6 bg-[#002F6C] text-white text-xs px-2 py-1">
                <Sparkles className="h-3 w-3 mr-1" />
                IA
              </Badge>
            </div>

            {/* Thumbnail Images */}
            <div className="flex gap-2 justify-center">
              <div className="w-16 h-20 border border-gray-200 rounded cursor-pointer hover:border-[#002F6C]">
                <img
                  src={book.cover || "/placeholder.svg"}
                  alt={book.title}
                  className="w-full h-full object-cover rounded"
                />
              </div>
              <div className="w-16 h-20 border border-gray-200 rounded cursor-pointer hover:border-[#002F6C]">
                <img
                  src={book.cover || "/placeholder.svg"}
                  alt={book.title}
                  className="w-full h-full object-cover rounded"
                />
              </div>
              <div className="w-16 h-20 border border-gray-200 rounded cursor-pointer hover:border-[#002F6C]">
                <img
                  src={book.cover || "/placeholder.svg"}
                  alt={book.title}
                  className="w-full h-full object-cover rounded"
                />
              </div>
            </div>
          </div>

          {/* Right Column - Product Info */}
          <div className="space-y-6">
            {/* Product Title and Basic Info */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="text-xs">{book.category}</Badge>
                <span className="text-xs text-gray-500">•</span>
                <span className="text-xs text-gray-500">Novo</span>
              </div>
              <h1 className="text-2xl font-normal text-gray-900 mb-2 leading-tight">{book.title}</h1>
              <p className="text-lg text-gray-600 mb-3">{book.author}</p>
              
              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-sm">★</span>
                  ))}
                </div>
                <span className="text-sm text-gray-600">({book.reviews} avaliações)</span>
              </div>
            </div>

            {/* Price Section */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-3xl font-normal text-gray-900">R$ {book.price.toFixed(2)}</span>
                <span className="text-lg text-gray-500 line-through">R$ {book.originalPrice.toFixed(2)}</span>
                <Badge className="bg-green-500 text-white text-xs px-2 py-1">
                  {Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)}% OFF
                </Badge>
              </div>
              <p className="text-sm text-green-600 font-medium">em até 12x de R$ {(book.price / 12).toFixed(2)} sem juros</p>
              <p className="text-sm text-gray-600 mt-1">Ver os meios de pagamento</p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                className="w-full bg-[#FFE600] text-[#002F6C] hover:bg-[#FFE600]/90 h-12 text-lg font-medium"
                onClick={handleAddToCart}
                disabled={addedToCart}
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                {addedToCart ? "✓ Adicionado ao carrinho!" : "Comprar agora"}
              </Button>
              
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1 border-[#002F6C] text-[#002F6C] hover:bg-[#002F6C]/5 h-10"
                >
                  <Heart className="h-4 w-4 mr-2" />
                  Favoritar
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-[#002F6C] text-[#002F6C] hover:bg-[#002F6C]/5 h-10"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Compartilhar
                </Button>
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="font-medium">Editora:</span>
                <span>{book.publisher}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="font-medium">Ano:</span>
                <span>{book.year}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="font-medium">Páginas:</span>
                <span>{book.pages}</span>
              </div>
            </div>

            {/* Audiobook Player */}
            {book.hasAudiobook && (
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-1">Audiolivro</h3>
                    <p className="text-sm text-gray-600">
                      Duração: {book.audioDuration}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    className="bg-[#002F6C] text-white hover:bg-[#002F6C]/90"
                    onClick={() => setIsPlaying(!isPlaying)}
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </Button>
                </div>
                <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#FFE600] w-1/3 transition-all" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Product Details Section - Estilo ML */}
        <div className="mt-8">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-white border-b">
              <TabsTrigger value="description" className="text-sm font-medium">Descrição</TabsTrigger>
              <TabsTrigger value="ai-summary" className="text-sm font-medium">
                <Sparkles className="h-4 w-4 mr-2" />
                Resumo IA
              </TabsTrigger>
              <TabsTrigger value="author" className="text-sm font-medium">Sobre o Autor</TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-6">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Descrição do produto</h3>
                <p className="text-gray-700 leading-relaxed text-pretty">{book.description}</p>
              </div>
            </TabsContent>

            <TabsContent value="ai-summary" className="mt-6">
              <AISummaryGenerator bookTitle={book.title} />
            </TabsContent>

            <TabsContent value="author" className="mt-6">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Sobre o autor</h3>
                <div className="flex gap-4">
                  <div className="h-16 w-16 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold text-[#002F6C]">
                    DB
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-2">{book.author}</h4>
                    <p className="text-gray-700 text-pretty">Autor renomado com diversas obras publicadas.</p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* AI Chat Section - Estilo ML */}
        <div className="mt-8">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-1 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-[#002F6C]" />
                  Assistente IA
                </h3>
                <p className="text-sm text-gray-600">Faça perguntas sobre este livro</p>
              </div>
              <Button
                onClick={() => setIsChatOpen(!isChatOpen)}
                className="bg-[#002F6C] text-white hover:bg-[#002F6C]/90"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                {isChatOpen ? "Fechar" : "Abrir Chat"}
              </Button>
            </div>
            {isChatOpen && <AIChat bookTitle={book.title} />}
          </div>
        </div>
      </div>

      {/* Footer - Estilo ML */}
      <footer className="bg-white border-t py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-[#002F6C] mb-4">Sobre o Meli-Ebooks</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-[#002F6C]">Sobre o Meli-Ebooks</a></li>
                <li><a href="#" className="hover:text-[#002F6C]">Investor relations</a></li>
                <li><a href="#" className="hover:text-[#002F6C]">Tendências</a></li>
                <li><a href="#" className="hover:text-[#002F6C]">Sustentabilidade</a></li>
                <li><a href="#" className="hover:text-[#002F6C]">Blog</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-[#002F6C] mb-4">Outros sites</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-[#002F6C]">Desenvolvedores</a></li>
                <li><a href="#" className="hover:text-[#002F6C]">Mercado Pago</a></li>
                <li><a href="#" className="hover:text-[#002F6C]">Envios</a></li>
                <li><a href="#" className="hover:text-[#002F6C]">Mercado Shops</a></li>
                <li><a href="#" className="hover:text-[#002F6C]">Mercado Ads</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-[#002F6C] mb-4">Contato</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-[#002F6C]">Comprar</a></li>
                <li><a href="#" className="hover:text-[#002F6C]">Vender</a></li>
                <li><a href="#" className="hover:text-[#002F6C]">Solução de problemas</a></li>
                <li><a href="#" className="hover:text-[#002F6C]">Segurança</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-[#002F6C] mb-4">Minha conta</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-[#002F6C]">Entre</a></li>
                <li><a href="#" className="hover:text-[#002F6C]">Vender</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8">
            <div className="text-center text-sm text-gray-500">
              <p>Copyright © 1999-2025 Meli-Ebooks LTDA.</p>
              <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs">
                <a href="#" className="hover:text-[#002F6C]">Trabalhe conosco</a>
                <a href="#" className="hover:text-[#002F6C]">Termos e condições</a>
                <a href="#" className="hover:text-[#002F6C]">Promoções</a>
                <a href="#" className="hover:text-[#002F6C]">Como cuidamos da sua privacidade</a>
                <a href="#" className="hover:text-[#002F6C]">Acessibilidade</a>
                <a href="#" className="hover:text-[#002F6C]">Contato</a>
                <a href="#" className="hover:text-[#002F6C]">Informações sobre seguros</a>
                <a href="#" className="hover:text-[#002F6C]">Programa de Afiliados</a>
                <a href="#" className="hover:text-[#002F6C]">Lista de presentes</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
