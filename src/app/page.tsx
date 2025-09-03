import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <>
      <Hero title="CUIDAR É NOSSA MISSÃO" subtitle="Sua saúde e bem-estar são nossa prioridade. Encontre medicamentos, produtos de higiene e cuidados pessoais com a qualidade que você merece." backgroundImage="/imagensNike/image-you-need.png">
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="pharmacy-cta primary px-8 py-3 text-lg">
            Ver Produtos
          </Button>
          <Button
            size="lg"
            className="pharmacy-cta outline px-8 py-3 text-lg">
            Fale com Farmacêutico
          </Button>
        </div>
      </Hero>

      {/* Statistics Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-white rounded-2xl p-8 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                <div className="text-4xl font-black text-emerald-600 mb-2">25+</div>
                <div className="text-gray-600 font-medium">Anos de Experiência</div>
              </div>
            </div>
            <div className="text-center group">
              <div className="bg-white rounded-2xl p-8 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                <div className="text-4xl font-black text-emerald-600 mb-2">5000+</div>
                <div className="text-gray-600 font-medium">Medicamentos Disponíveis</div>
              </div>
            </div>
            <div className="text-center group">
              <div className="bg-white rounded-2xl p-8 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                <div className="text-4xl font-black text-emerald-600 mb-2">50K+</div>
                <div className="text-gray-600 font-medium">Clientes Atendidos</div>
              </div>
            </div>
            <div className="text-center group">
              <div className="bg-white rounded-2xl p-8 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                <div className="text-4xl font-black text-emerald-600 mb-2">24/7</div>
                <div className="text-gray-600 font-medium">Atendimento ao Cliente</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-6 py-3 bg-emerald-600 text-white text-sm font-bold mb-6">POR QUE ESCOLHER</div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Farmácia Vanaci</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Experiência, qualidade e cuidado que fazem a diferença na sua saúde e bem-estar
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white border-2 border-gray-100 group hover:border-emerald-500 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
              <CardHeader className="text-center pb-8">
                <div className="w-16 h-16 mx-auto mb-6 bg-emerald-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <CardTitle className="text-xl font-bold text-slate-900 mb-3">Qualidade Garantida</CardTitle>
                <CardDescription className="text-slate-600 leading-relaxed">
                  Todos os nossos medicamentos são rigorosamente testados e aprovados pela ANVISA, garantindo sua segurança e eficácia
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-white border-2 border-gray-100 group hover:border-emerald-500 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
              <CardHeader className="text-center pb-8">
                <div className="w-16 h-16 mx-auto mb-6 bg-emerald-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                  </svg>
                </div>
                <CardTitle className="text-xl font-bold text-slate-900 mb-3">Atendimento Especializado</CardTitle>
                <CardDescription className="text-slate-600 leading-relaxed">
                  Nossa equipe de farmacêuticos qualificados está sempre pronta para orientar e esclarecer suas dúvidas
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-white border-2 border-gray-100 group hover:border-emerald-500 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
              <CardHeader className="text-center pb-8">
                <div className="w-16 h-16 mx-auto mb-6 bg-emerald-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                  </svg>
                </div>
                <CardTitle className="text-xl font-bold text-slate-900 mb-3">Entrega Rápida</CardTitle>
                <CardDescription className="text-slate-600 leading-relaxed">
                  Receba seus medicamentos no conforto da sua casa com nossa entrega expressa e segura
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-6 py-3 bg-emerald-600 text-white text-sm font-bold mb-6">PRODUTOS EM DESTAQUE</div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Mais Procurados</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">Descubra nossos medicamentos e produtos mais procurados, com qualidade garantida e preços especiais</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border-2 border-gray-200 bg-white overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/20 rounded-full blur-xl"></div>
              <CardHeader className="relative">
                <div className="flex justify-between items-start mb-4">
                  <CardTitle className="text-xl font-bold text-slate-900">Dipirona 500mg</CardTitle>
                  <Badge className="bg-emerald-600 text-white border-0 shadow-lg">Mais Vendido</Badge>
                </div>
                <CardDescription className="text-slate-600 mb-6">Analgésico e antitérmico de ação rápida e eficaz</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-3xl font-black text-emerald-600">R$ 12,90</span>
                    <p className="text-sm text-slate-400">por caixa</p>
                  </div>
                  <Button className="pharmacy-cta primary shadow-lg group-hover:scale-105 transition-transform duration-300 font-bold">Adicionar</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border-2 border-gray-200 bg-white overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/20 rounded-full blur-xl"></div>
              <CardHeader className="relative">
                <div className="flex justify-between items-start mb-4">
                  <CardTitle className="text-xl font-bold text-slate-900">Vitamina C 1g</CardTitle>
                  <Badge className="bg-emerald-600 text-white border-0 shadow-lg">Popular</Badge>
                </div>
                <CardDescription className="text-slate-600 mb-6">Suplemento vitamínico para fortalecer a imunidade</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-3xl font-black text-emerald-600">R$ 24,50</span>
                    <p className="text-sm text-slate-400">por frasco</p>
                  </div>
                  <Button className="pharmacy-cta primary shadow-lg group-hover:scale-105 transition-transform duration-300 font-bold">Adicionar</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border-2 border-gray-200 bg-white overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/20 rounded-full blur-xl"></div>
              <CardHeader className="relative">
                <div className="flex justify-between items-start mb-4">
                  <CardTitle className="text-xl font-bold text-slate-900">Kit Primeiros Socorros</CardTitle>
                  <Badge className="bg-emerald-600 text-white border-0 shadow-lg">Oferta</Badge>
                </div>
                <CardDescription className="text-slate-600 mb-6">Kit completo para emergências domésticas e viagens</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-3xl font-black text-emerald-600">R$ 89,90</span>
                    <p className="text-sm text-slate-400">kit completo</p>
                  </div>
                  <Button className="pharmacy-cta primary shadow-lg group-hover:scale-105 transition-transform duration-300 font-bold">Adicionar</Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link href="/products">
              <Button size="lg" className="pharmacy-cta primary px-12 py-6 text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 font-bold">
                Ver Todos os Produtos
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-6 py-3 bg-emerald-600 text-white text-sm font-bold mb-6">DEPOIMENTOS</div>
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-slate-900">
              O que nossos
              <br />
              <span className="text-emerald-600">Clientes Dizem</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">Histórias reais de clientes que confiam na Farmácia Vanaci para cuidar da sua saúde</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group p-8 bg-gray-50 border-2 border-gray-200 hover:border-emerald-500 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="flex items-center mb-6">
                <div className="flex text-emerald-500 text-lg">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="animate-pulse" style={{ animationDelay: `${i * 100}ms` }}>
                      ★
                    </span>
                  ))}
                </div>
                <span className="ml-3 text-sm font-medium text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-6 text-lg leading-relaxed italic">
                "O atendimento da Farmácia Vanaci é excepcional. Sempre encontro os medicamentos que preciso e recebo orientações valiosas!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4 shadow-lg">MS</div>
                <div>
                  <p className="font-semibold text-slate-900 text-lg">Maria Silva</p>
                  <p className="text-sm text-gray-600">Cliente há 8 anos • São Paulo</p>
                </div>
              </div>
            </Card>

            <Card className="group p-8 bg-gray-50 border-2 border-gray-200 hover:border-emerald-500 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="flex items-center mb-6">
                <div className="flex text-emerald-500 text-lg">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="animate-pulse" style={{ animationDelay: `${i * 100}ms` }}>
                      ★
                    </span>
                  ))}
                </div>
                <span className="ml-3 text-sm font-medium text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-6 text-lg leading-relaxed italic">
                "A entrega é sempre rápida e os farmacêuticos são muito atenciosos. Confio totalmente na qualidade dos produtos!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4 shadow-lg">JO</div>
                <div>
                  <p className="font-semibold text-slate-900 text-lg">João Oliveira</p>
                  <p className="text-sm text-gray-600">Cliente fiel • Rio de Janeiro</p>
                </div>
              </div>
            </Card>

            <Card className="group p-8 bg-gray-50 border-2 border-gray-200 hover:border-emerald-500 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="flex items-center mb-6">
                <div className="flex text-emerald-500 text-lg">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="animate-pulse" style={{ animationDelay: `${i * 100}ms` }}>
                      ★
                    </span>
                  ))}
                </div>
                <span className="ml-3 text-sm font-medium text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-6 text-lg leading-relaxed italic">"Desde que descobri a Farmácia Vanaci, não compro em outro lugar. Preços justos e atendimento humanizado!"</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4 shadow-lg">AS</div>
                <div>
                  <p className="font-semibold text-slate-900 text-lg">Ana Santos</p>
                  <p className="text-sm text-gray-600">Cliente satisfeita • Belo Horizonte</p>
                </div>
              </div>
            </Card>
          </div>

          <div className="text-center mt-12">
            <div className="inline-flex items-center px-6 py-3 bg-emerald-600 text-white rounded-full font-bold shadow-lg">4.9/5 baseado em mais de 10.000 avaliações de clientes</div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-emerald-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-6">FIQUE POR DENTRO</h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Seja o primeiro a saber sobre novos produtos, ofertas exclusivas e dicas de saúde.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              placeholder="Digite seu email" 
              className="flex-1 bg-white text-slate-900 border-0 h-12 px-4 rounded-lg"
            />
            <Button className="bg-white text-emerald-900 hover:bg-emerald-50 h-12 px-8 font-bold">
              Inscrever-se
            </Button>
          </div>
          <p className="text-sm text-emerald-200 mt-4">
            Ao se inscrever, você concorda com nossa Política de Privacidade e Termos de Uso.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-emerald-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 via-emerald-700 to-emerald-600"></div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-white text-emerald-900 text-sm font-bold mb-8">CUIDAR É NOSSA MISSÃO</div>

          <h2 className="text-4xl md:text-6xl font-black mb-6 text-white leading-tight">
            Pronto para
            <br />
            <span className="text-emerald-100">Cuidar da Sua Saúde?</span>
          </h2>

          <p className="text-xl md:text-2xl mb-12 text-emerald-50 max-w-3xl mx-auto leading-relaxed font-medium">
            Junte-se a milhares de clientes que confiam na Farmácia Vanaci para qualidade, atendimento e cuidado.
            <br className="hidden md:block" />
            Sua jornada para o bem-estar começa aqui.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link href="/products">
              <Button size="lg" className="px-12 py-6 text-lg bg-white text-emerald-900 hover:bg-emerald-50 shadow-2xl hover:shadow-3xl transition-all duration-300 font-bold group">
                Ver Produtos
                <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
              </Button>
            </Link>

            <Button
              size="lg"
              className="px-12 py-6 text-lg border-2 border-white bg-transparent text-white hover:bg-white hover:text-emerald-900 shadow-2xl hover:shadow-3xl transition-all duration-300 font-bold">
              Fale Conosco
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="font-bold text-white mb-1">Entrega Grátis</div>
              <div className="text-white/80 text-sm">Em compras acima de R$ 50</div>
              <div className="text-white/60 text-xs mt-1">Para toda a cidade</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="font-bold text-white mb-1">Troca Fácil</div>
              <div className="text-white/80 text-sm">Até 30 dias para trocar</div>
              <div className="text-white/60 text-xs mt-1">Sem complicações</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="font-bold text-white mb-1">Atendimento 24/7</div>
              <div className="text-white/80 text-sm">Farmacêuticos disponíveis</div>
              <div className="text-white/60 text-xs mt-1">contato@farmaciavanaci.com</div>
            </div>
          </div>
        </div>

        {/* Pharmacy Cross Logo */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 opacity-20">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 30 L40 30 M30 20 L30 40" stroke="white" strokeWidth="4" strokeLinecap="round" />
            <circle cx="30" cy="30" r="25" stroke="white" strokeWidth="2" fill="none" />
          </svg>
        </div>
      </section>
    </>
  );
}
