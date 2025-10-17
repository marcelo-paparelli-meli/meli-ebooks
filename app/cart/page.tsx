"use client"

import { useState } from "react"
import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  Heart,
  Share2,
  Sparkles,
  MessageCircle,
  X,
  Check,
  Gift,
  Truck,
  Shield,
  CreditCard,
  Search,
  Menu,
  BookOpen,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useCart } from "@/lib/cart-context"

export default function CartPage() {
  const { t } = useLanguage()
  const { items: cartItems, itemCount } = useCart()
  const [searchQuery, setSearchQuery] = useState("")
  const [couponCode, setCouponCode] = useState("")
  const [appliedCoupon, setAppliedCoupon] = useState("")
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [showCouponSuccess, setShowCouponSuccess] = useState(false)

  // Mock data para recomendações
  const recommendations = [
    {
      id: 4,
      title: "A Culpa é das Estrelas",
      author: "John Green",
      type: "E-book",
      price: 16.90,
      originalPrice: 24.90,
      discount: 32,
      cover: "/a-culpa-e-das-estrelas-book-cover.jpg",
      reason: "Baseado nos seus livros de ficção",
    },
    {
      id: 5,
      title: "O Poder do Hábito",
      author: "Charles Duhigg",
      type: "E-book",
      price: 22.90,
      originalPrice: 32.90,
      discount: 30,
      cover: "/o-poder-do-habito-book-cover.jpg",
      reason: "Recomendado para quem gosta de não-ficção",
    },
  ]

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0)
  const discount = appliedCoupon ? subtotal * 0.1 : 0 // 10% de desconto com cupom
  const total = subtotal - discount

  const handleQuantityChange = (id: number, newQuantity: number) => {
    // Implementar lógica de mudança de quantidade
    console.log(`Item ${id} quantity changed to ${newQuantity}`)
  }

  const handleRemoveItem = (id: number) => {
    // Implementar lógica de remoção
    console.log(`Item ${id} removed`)
  }

  const handleApplyCoupon = () => {
    if (couponCode.trim()) {
      setAppliedCoupon(couponCode)
      setShowCouponSuccess(true)
      setTimeout(() => setShowCouponSuccess(false), 3000)
    }
  }

  const handleAddRecommendation = (item: any) => {
    // Implementar lógica de adicionar recomendação
    console.log(`Added recommendation: ${item.title}`)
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

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-[#002F6C]">Início</Link>
            <span>›</span>
            <span className="text-[#002F6C] font-medium">Carrinho de Compras</span>
          </nav>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Coluna Esquerda - Itens do Carrinho */}
          <div className="lg:col-span-2 space-y-6">
            {/* Título e contador */}
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-900">
                Carrinho de Compras
              </h1>
              <span className="text-sm text-gray-600">
                {cartItems.length} {cartItems.length === 1 ? 'item' : 'itens'}
              </span>
            </div>

            {/* Lista de Itens */}
            <div className="space-y-4">
              {cartItems.length === 0 ? (
                <Card className="text-center py-12">
                  <CardContent>
                    <ShoppingCart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Seu carrinho está vazio
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Que tal descobrir alguns livros incríveis?
                    </p>
                    <Link href="/">
                      <Button className="bg-[#FFE600] text-[#002F6C] hover:bg-[#FFE600]/90">
                        <BookOpen className="h-4 w-4 mr-2" />
                        Explorar Livros
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ) : (
                cartItems.map((item) => (
                  <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <CardContent className="p-0">
                      <div className="flex flex-col sm:flex-row">
                        {/* Imagem do produto */}
                        <div className="sm:w-32 w-full h-48 sm:h-32 bg-gray-100 flex-shrink-0">
                          <img
                            src={item.cover}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Informações do produto */}
                        <div className="flex-1 p-4">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge variant="secondary" className="text-xs">
                                  {item.type}
                                </Badge>
                                <span className="text-xs text-gray-500">•</span>
                                <span className="text-xs text-gray-500">{item.format}</span>
                              </div>
                              
                              <h3 className="font-medium text-gray-900 mb-1 line-clamp-2">
                                {item.title}
                              </h3>
                              <p className="text-sm text-gray-600 mb-3">{item.author}</p>
                              
                              <div className="flex items-center gap-4 text-sm text-gray-600">
                                <span>{item.pages && `${item.pages} páginas`}</span>
                                <span>{item.duration && item.duration}</span>
                              </div>
                            </div>

                            {/* Preços e controles */}
                            <div className="flex flex-col sm:items-end gap-4">
                              <div className="text-right">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-lg font-bold text-gray-900">
                                    R$ {item.price.toFixed(2).replace('.', ',')}
                                  </span>
                                  {item.originalPrice && (
                                    <>
                                      <span className="text-sm text-gray-500 line-through">
                                        R$ {item.originalPrice.toFixed(2).replace('.', ',')}
                                      </span>
                                      <Badge className="bg-green-500 text-white text-xs">
                                        {item.discount}% OFF
                                      </Badge>
                                    </>
                                  )}
                                </div>
                                <p className="text-sm text-gray-600">
                                  Subtotal: R$ {(item.price * (item.quantity || 1)).toFixed(2).replace('.', ',')}
                                </p>
                              </div>

                              {/* Controles de quantidade e ações */}
                              <div className="flex items-center gap-3">
                                <div className="flex items-center border border-gray-300 rounded-md">
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => handleQuantityChange(item.id, Math.max(1, (item.quantity || 1) - 1))}
                                  >
                                    <Minus className="h-4 w-4" />
                                  </Button>
                                  <span className="px-3 py-1 text-sm font-medium min-w-[2rem] text-center">
                                    {item.quantity || 1}
                                  </span>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => handleQuantityChange(item.id, (item.quantity || 1) + 1)}
                                  >
                                    <Plus className="h-4 w-4" />
                                  </Button>
                                </div>

                                <div className="flex gap-1">
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-gray-400 hover:text-red-500"
                                    onClick={() => handleRemoveItem(item.id)}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-gray-400 hover:text-red-500"
                                  >
                                    <Heart className="h-4 w-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-gray-400 hover:text-blue-500"
                                  >
                                    <Share2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>

            {/* Seção de Recomendações com IA */}
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="h-5 w-5 text-[#002F6C]" />
                  <h3 className="text-lg font-semibold text-gray-900">
                    Recomendações para você
                  </h3>
                  <Badge className="bg-[#002F6C] text-white text-xs">IA</Badge>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Baseado nos seus itens do carrinho, nossa IA selecionou estes títulos que podem te interessar.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {recommendations.map((item) => (
                    <div key={item.id} className="flex gap-3 p-3 bg-white rounded-lg border hover:shadow-md transition-shadow">
                      <img
                        src={item.cover}
                        alt={item.title}
                        className="w-16 h-20 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-sm text-gray-900 line-clamp-2 mb-1">
                          {item.title}
                        </h4>
                        <p className="text-xs text-gray-600 mb-2">{item.author}</p>
                        <p className="text-xs text-blue-600 mb-2">{item.reason}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-gray-900">
                              R$ {item.price.toFixed(2).replace('.', ',')}
                            </span>
                            <span className="text-xs text-gray-500 line-through">
                              R$ {item.originalPrice.toFixed(2).replace('.', ',')}
                            </span>
                            <Badge className="bg-green-500 text-white text-xs">
                              {item.discount}% OFF
                            </Badge>
                          </div>
                          <Button
                            size="sm"
                            className="bg-[#002F6C] text-white hover:bg-[#002F6C]/90 text-xs"
                            onClick={() => handleAddRecommendation(item)}
                          >
                            Adicionar
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Coluna Direita - Resumo do Pedido */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Resumo do Pedido
                </h3>

                {cartItems.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-600 mb-4">
                      Adicione itens ao carrinho para ver o resumo
                    </p>
                    <Link href="/">
                      <Button variant="outline" className="w-full">
                        <BookOpen className="h-4 w-4 mr-2" />
                        Ver Livros
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <>
                    {/* Cupom de desconto */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Cupom de desconto
                      </label>
                      <div className="flex gap-2">
                        <Input
                          placeholder="Digite o código"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          className="flex-1"
                        />
                        <Button
                          onClick={handleApplyCoupon}
                          disabled={!couponCode.trim() || !!appliedCoupon}
                          className="bg-[#002F6C] text-white hover:bg-[#002F6C]/90"
                        >
                          {appliedCoupon ? <Check className="h-4 w-4" /> : "Aplicar"}
                        </Button>
                      </div>
                      {appliedCoupon && (
                        <div className="mt-2 flex items-center gap-2 text-sm text-green-600">
                          <Check className="h-4 w-4" />
                          <span>Cupom "{appliedCoupon}" aplicado com sucesso!</span>
                        </div>
                      )}
                    </div>

                    {/* Resumo de preços */}
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between text-sm">
                        <span>Subtotal ({cartItems.length} itens)</span>
                        <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
                      </div>
                      
                      {appliedCoupon && (
                        <div className="flex justify-between text-sm text-green-600">
                          <span>Desconto ({appliedCoupon})</span>
                          <span>-R$ {discount.toFixed(2).replace('.', ',')}</span>
                        </div>
                      )}
                      
                      <div className="flex justify-between text-sm">
                        <span>Frete</span>
                        <span className="text-green-600 font-medium">Grátis</span>
                      </div>
                      
                      <div className="border-t pt-3">
                        <div className="flex justify-between text-lg font-bold">
                          <span>Total</span>
                          <span>R$ {total.toFixed(2).replace('.', ',')}</span>
                        </div>
                      </div>
                    </div>

                    {/* Botão de finalizar compra */}
                    <Button className="w-full bg-[#FFE600] text-[#002F6C] hover:bg-[#FFE600]/90 h-12 text-lg font-semibold mb-4">
                      <CreditCard className="h-5 w-5 mr-2" />
                      Finalizar Compra
                    </Button>

                    {/* Benefícios */}
                    <div className="space-y-3 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Truck className="h-4 w-4 text-green-600" />
                        <span>Frete grátis para todo o Brasil</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-blue-600" />
                        <span>Compra 100% segura</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Gift className="h-4 w-4 text-purple-600" />
                        <span>Programa de fidelidade</span>
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Widget de Chat Flutuante */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsChatOpen(true)}
          className="bg-[#002F6C] text-white hover:bg-[#002F6C]/90 rounded-full h-14 w-14 shadow-lg"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>

      {/* Modal de Chat */}
      {isChatOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md h-[500px] flex flex-col">
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#002F6C]" />
                <h3 className="font-semibold text-gray-900">Assistente IA</h3>
                <Badge className="bg-[#002F6C] text-white text-xs">Online</Badge>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsChatOpen(false)}
                className="h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto">
              <div className="space-y-4">
                <div className="bg-blue-50 rounded-lg p-3">
                  <p className="text-sm text-gray-700">
                    Olá! Sou seu assistente de compras. Posso ajudar com dúvidas sobre os produtos, 
                    formas de pagamento, entrega e muito mais. O que você gostaria de saber?
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" className="text-xs">
                    Formas de pagamento
                  </Button>
                  <Button variant="outline" size="sm" className="text-xs">
                    Prazo de entrega
                  </Button>
                  <Button variant="outline" size="sm" className="text-xs">
                    Troca e devolução
                  </Button>
                  <Button variant="outline" size="sm" className="text-xs">
                    Descontos disponíveis
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="p-4 border-t">
              <div className="flex gap-2">
                <Input
                  placeholder="Digite sua mensagem..."
                  className="flex-1"
                />
                <Button size="icon" className="bg-[#002F6C] text-white">
                  <MessageCircle className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast de sucesso */}
      {showCouponSuccess && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-in slide-in-from-right">
          <div className="flex items-center gap-2">
            <Check className="h-4 w-4" />
            <span>Cupom aplicado com sucesso!</span>
          </div>
        </div>
      )}
    </div>
  )
}
