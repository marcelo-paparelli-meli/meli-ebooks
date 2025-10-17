"use client"

import { useState } from "react"
import {
  Search,
  BookOpen,
  Sparkles,
  ChevronRight,
  Menu,
  ShoppingCart,
  MapPin,
  CreditCard,
  DollarSign,
  Star,
  Shield,
  User,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useLanguage } from "@/lib/language-context"
import { useCart } from "@/lib/cart-context"

const books = [
  {
    id: 1,
    title: "O Código da Vinci",
    author: "Dan Brown",
    price: 24.9,
    originalPrice: 39.9,
    cover: "/o-codigo-da-vinci-book-cover.jpg",
    category: "Ficção",
    trending: true,
    aiSummary: true,
  },
  {
    id: 2,
    title: "Harry Potter e a Pedra Filosofal",
    author: "J.K. Rowling",
    price: 29.9,
    originalPrice: 49.9,
    cover: "/generic-wizard-book-cover.png",
    category: "Fantasia",
    trending: true,
    aiSummary: true,
  },
  {
    id: 3,
    title: "O Poder do Hábito",
    author: "Charles Duhigg",
    price: 27.9,
    originalPrice: 44.9,
    cover: "/o-poder-do-habito-book-cover.jpg",
    category: "Autoajuda",
    trending: false,
    aiSummary: true,
  },
  {
    id: 4,
    title: "A Culpa é das Estrelas",
    author: "John Green",
    price: 22.9,
    originalPrice: 35.9,
    cover: "/a-culpa-e-das-estrelas-book-cover.jpg",
    category: "Juvenil",
    trending: true,
    aiSummary: true,
  },
  {
    id: 5,
    title: "Sapiens",
    author: "Yuval Noah Harari",
    price: 32.9,
    originalPrice: 54.9,
    cover: "/sapiens-book-cover.png",
    category: "Negócios",
    trending: false,
    aiSummary: true,
  },
  {
    id: 6,
    title: "O Pequeno Príncipe",
    author: "Antoine de Saint-Exupéry",
    price: 19.9,
    originalPrice: 29.9,
    cover: "/o-pequeno-principe-book-cover.jpg",
    category: "Infantil",
    trending: false,
    aiSummary: true,
  },
]


export default function Home() {
  const { t } = useLanguage()
  const { itemCount } = useCart()
  const [searchQuery, setSearchQuery] = useState("")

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

      {/* Banner promocional simples como no ML */}
      <section className="bg-[#FFE600] py-2">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-sm text-[#002F6C] font-medium">
              Queima de estoque. Até 70% off. Frete grátis a partir de R$ 19. Só até 26 de outubro. Aproveite.
            </p>
          </div>
        </div>
      </section>

      {/* Cards de funcionalidades no estilo ML */}
      <section className="bg-white py-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {/* Card 1: Entre na sua conta */}
            <div className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="h-14 w-14 rounded-lg bg-[#FFE600]/20 flex items-center justify-center mb-1">
                  <User className="h-7 w-7 text-[#002F6C]" />
                </div>
                <div>
                  <h3 className="font-semibold text-xs text-gray-900 mb-1">Entre na sua conta</h3>
                  <p className="text-[11px] text-gray-600 mb-2 leading-tight">
                    Aproveite ofertas para comprar tudo que quiser.
                  </p>
                  <Button variant="link" className="text-[11px] text-blue-600 p-0 h-auto font-normal">
                    Entrar na sua conta
                  </Button>
                </div>
              </div>
            </div>

            {/* Card 2: Localização */}
            <div className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="h-14 w-14 rounded-lg bg-[#FFE600]/20 flex items-center justify-center mb-1">
                  <MapPin className="h-7 w-7 text-[#002F6C]" />
                </div>
                <div>
                  <h3 className="font-semibold text-xs text-gray-900 mb-1">Insira sua localização</h3>
                  <p className="text-[11px] text-gray-600 mb-2 leading-tight">Confira os custos e prazos de entrega.</p>
                  <Button variant="link" className="text-[11px] text-blue-600 p-0 h-auto font-normal">
                    Informar localização
                  </Button>
                </div>
              </div>
            </div>

            {/* Card 3: Meios de pagamento */}
            <div className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="h-14 w-14 rounded-lg bg-[#FFE600]/20 flex items-center justify-center mb-1">
                  <CreditCard className="h-7 w-7 text-[#002F6C]" />
                </div>
                <div>
                  <h3 className="font-semibold text-xs text-gray-900 mb-1">Meios de pagamento</h3>
                  <p className="text-[11px] text-gray-600 mb-2 leading-tight">
                    Pague suas compras com rapidez e segurança.
                  </p>
                  <Button variant="link" className="text-[11px] text-blue-600 p-0 h-auto font-normal">
                    Mostrar meios
                  </Button>
                </div>
              </div>
            </div>

            {/* Card 4: Menos de R$100 */}
            <div className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="h-14 w-14 rounded-lg bg-[#FFE600]/20 flex items-center justify-center mb-1">
                  <DollarSign className="h-7 w-7 text-[#002F6C]" />
                </div>
                <div>
                  <h3 className="font-semibold text-xs text-gray-900 mb-1">Menos de R$100</h3>
                  <p className="text-[11px] text-gray-600 mb-2 leading-tight">Confira e-books com preços baixos.</p>
                  <Button variant="link" className="text-[11px] text-blue-600 p-0 h-auto font-normal">
                    Mostrar produtos
                  </Button>
                </div>
              </div>
            </div>

            {/* Card 5: Mais vendidos */}
            <div className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="h-14 w-14 rounded-lg bg-[#FFE600]/20 flex items-center justify-center mb-1">
                  <Star className="h-7 w-7 text-[#002F6C]" />
                </div>
                <div>
                  <h3 className="font-semibold text-xs text-gray-900 mb-1">Mais vendidos</h3>
                  <p className="text-[11px] text-gray-600 mb-2 leading-tight">Explore os e-books que são tendência.</p>
                  <Button variant="link" className="text-[11px] text-blue-600 p-0 h-auto font-normal">
                    Ir para Mais vendidos
                  </Button>
                </div>
              </div>
            </div>

            {/* Card 6: Compra garantida */}
            <div className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="h-14 w-14 rounded-lg bg-[#FFE600]/20 flex items-center justify-center mb-1">
                  <Shield className="h-7 w-7 text-[#002F6C]" />
                </div>
                <div>
                  <h3 className="font-semibold text-xs text-gray-900 mb-1">Compra garantida</h3>
                  <p className="text-[11px] text-gray-600 mb-2 leading-tight">Você pode devolver sua compra grátis.</p>
                  <Button variant="link" className="text-[11px] text-blue-600 p-0 h-auto font-normal">
                    Como funciona
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção OFERTAS DO DIA no estilo ML */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-md p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-normal text-gray-900 mb-1">OFERTAS DO DIA</h2>
              </div>
              <Link href="#" className="text-sm text-blue-600 hover:text-blue-700 font-normal">
                Mostrar todas as ofertas
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {books.slice(0, 6).map((book) => (
                <Link key={book.id} href={`/book/${book.id}`}>
                  <div className="group cursor-pointer">
                    <div className="relative mb-3 overflow-hidden rounded-md transition-transform group-hover:scale-105">
                      <img
                        src={book.cover || "/placeholder.svg"}
                        alt={book.title}
                        className="w-full aspect-[2/3] object-cover"
                      />
                      {book.trending && (
                        <Badge className="absolute top-2 left-2 bg-green-500 text-white text-xs font-semibold px-2">
                          {Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)}% OFF
                        </Badge>
                      )}
                    </div>
                    <div>
                      <p className="text-lg font-normal text-gray-900 mb-1">R$ {book.price.toFixed(2)}</p>
                      <p className="text-xs text-gray-500 line-through mb-2">R$ {book.originalPrice.toFixed(2)}</p>
                      <h3 className="text-sm text-gray-700 line-clamp-2 leading-tight mb-1">{book.title}</h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Seção OFERTAS RELÂMPAGO no estilo ML */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-normal text-gray-900">OFERTAS RELÂMPAGO</h2>
            <Link href="#" className="text-sm text-blue-600 hover:text-blue-700 font-normal flex items-center gap-1">
              Mostrar todas as ofertas
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {books.map((book) => (
              <Link key={book.id} href={`/book/${book.id}`}>
                <div className="group cursor-pointer bg-white rounded-md p-3 hover:shadow-md transition-shadow">
                  <div className="relative mb-3 overflow-hidden rounded-md">
                    <img
                      src={book.cover || "/placeholder.svg"}
                      alt={book.title}
                      className="w-full aspect-[2/3] object-cover"
                    />
                    {book.aiSummary && (
                      <Badge className="absolute top-2 left-2 bg-[#002F6C] text-white text-xs px-2">
                        <Sparkles className="h-3 w-3 mr-1 inline" />
                        IA
                      </Badge>
                    )}
                  </div>
                  <div>
                    <p className="text-lg font-normal text-gray-900 mb-1">R$ {book.price.toFixed(2)}</p>
                    <p className="text-xs text-gray-500 line-through mb-2">R$ {book.originalPrice.toFixed(2)}</p>
                    <h3 className="text-sm text-gray-700 line-clamp-2 leading-tight mb-1">{book.title}</h3>
                    <p className="text-xs text-gray-500">{book.author}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Seção ENTREGA FULL no estilo ML */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-normal text-gray-900">ENTREGA FULL</h2>
            <Link href="#" className="text-sm text-blue-600 hover:text-blue-700 font-normal flex items-center gap-1">
              Ver mais
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {books.slice(0, 4).map((book) => (
              <Link key={book.id} href={`/book/${book.id}`}>
                <div className="group cursor-pointer bg-white rounded-md p-3 hover:shadow-md transition-shadow">
                  <div className="relative mb-3 overflow-hidden rounded-md">
                    <img
                      src={book.cover || "/placeholder.svg"}
                      alt={book.title}
                      className="w-full aspect-[2/3] object-cover"
                    />
                    {book.aiSummary && (
                      <Badge className="absolute top-2 left-2 bg-[#002F6C] text-white text-xs px-2">
                        <Sparkles className="h-3 w-3 mr-1 inline" />
                        IA
                      </Badge>
                    )}
                  </div>
                  <div>
                    <p className="text-lg font-normal text-gray-900 mb-1">R$ {book.price.toFixed(2)}</p>
                    <p className="text-xs text-gray-500 line-through mb-2">R$ {book.originalPrice.toFixed(2)}</p>
                    <h3 className="text-sm text-gray-700 line-clamp-2 leading-tight mb-1">{book.title}</h3>
                    <p className="text-xs text-gray-500">{book.author}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer no estilo ML */}
      <footer className="bg-white border-t py-8">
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
