import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <>
      <Hero title="NIKE" subtitle="Innovation never stops. Discover the latest in athletic performance and style." backgroundImage="/imagensNike/nike-air-force-1-white.png">
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link href="/products">
            <Button
              size="lg"
              className="bg-white text-black hover:bg-gray-100 text-lg px-12 py-6 font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105">
              Shop Now
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-black text-lg px-12 py-6 font-bold transition-all duration-300">
            Explore
          </Button>
        </div>
      </Hero>

      {/* Statistics Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-white rounded-2xl p-8 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                <div className="text-4xl font-black text-black mb-2">50+</div>
                <div className="text-gray-600 font-medium">Years of Innovation</div>
              </div>
            </div>
            <div className="text-center group">
              <div className="bg-white rounded-2xl p-8 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                <div className="text-4xl font-black text-black mb-2">100M+</div>
                <div className="text-gray-600 font-medium">Athletes Worldwide</div>
              </div>
            </div>
            <div className="text-center group">
              <div className="bg-white rounded-2xl p-8 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                <div className="text-4xl font-black text-black mb-2">23</div>
                <div className="text-gray-600 font-medium">Nike Products</div>
              </div>
            </div>
            <div className="text-center group">
              <div className="bg-white rounded-2xl p-8 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                <div className="text-4xl font-black text-black mb-2">24/7</div>
                <div className="text-gray-600 font-medium">Customer Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-6 py-3 bg-black text-white text-sm font-bold mb-6">WHY NIKE</div>
            <h2 className="text-4xl md:text-5xl font-black text-black mb-6">Innovation That Moves You</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From breakthrough technology to iconic design, discover what makes Nike the world's leading athletic brand
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white border-2 border-gray-100 group hover:border-orange-500 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
              <CardHeader className="text-center pb-8">
                <div className="w-16 h-16 mx-auto mb-6 bg-black rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <CardTitle className="text-xl font-bold text-black mb-3">Premium Quality</CardTitle>
                <CardDescription className="text-gray-600 leading-relaxed">
                  Every Nike product is crafted with the highest quality materials and cutting-edge technology for unmatched performance
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-white border-2 border-gray-100 group hover:border-orange-500 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
              <CardHeader className="text-center pb-8">
                <div className="w-16 h-16 mx-auto mb-6 bg-black rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                  </svg>
                </div>
                <CardTitle className="text-xl font-bold text-black mb-3">Athlete Expertise</CardTitle>
                <CardDescription className="text-gray-600 leading-relaxed">
                  Designed by athletes, for athletes. Our products are tested and refined by the world's greatest performers
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-white border-2 border-gray-100 group hover:border-orange-500 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
              <CardHeader className="text-center pb-8">
                <div className="w-16 h-16 mx-auto mb-6 bg-black rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                  </svg>
                </div>
                <CardTitle className="text-xl font-bold text-black mb-3">Global Reach</CardTitle>
                <CardDescription className="text-gray-600 leading-relaxed">
                  Available worldwide with fast shipping and exceptional customer service wherever you are
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-6 py-3 bg-orange-500 text-black text-sm font-bold mb-6">FEATURED</div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Trending Now</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">Discover the most popular Nike products loved by athletes worldwide</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border-2 border-gray-700 bg-gray-900 overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-orange-500/20 rounded-full blur-xl"></div>
              <CardHeader className="relative">
                <div className="flex justify-between items-start mb-4">
                  <CardTitle className="text-xl font-bold text-white">Air Jordan 1 Low</CardTitle>
                  <Badge className="bg-orange-500 text-black border-0 shadow-lg">Bestseller</Badge>
                </div>
                <CardDescription className="text-gray-300 mb-6">Iconic basketball sneaker with premium leather construction</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-3xl font-black text-orange-500">€ 149.99</span>
                    <p className="text-sm text-gray-400">per pair</p>
                  </div>
                  <Button className="bg-orange-500 hover:bg-orange-600 text-black shadow-lg group-hover:scale-105 transition-transform duration-300 font-bold">Add to Cart</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border-2 border-gray-700 bg-gray-900 overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-orange-500/20 rounded-full blur-xl"></div>
              <CardHeader className="relative">
                <div className="flex justify-between items-start mb-4">
                  <CardTitle className="text-xl font-bold text-white">Nike Air Max 90</CardTitle>
                  <Badge className="bg-orange-500 text-black border-0 shadow-lg">Popular</Badge>
                </div>
                <CardDescription className="text-gray-300 mb-6">Classic running shoe with visible Air cushioning technology</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-3xl font-black text-orange-500">€ 129.99</span>
                    <p className="text-sm text-gray-400">per pair</p>
                  </div>
                  <Button className="bg-orange-500 hover:bg-orange-600 text-black shadow-lg group-hover:scale-105 transition-transform duration-300 font-bold">Add to Cart</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border-2 border-gray-700 bg-gray-900 overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-orange-500/20 rounded-full blur-xl"></div>
              <CardHeader className="relative">
                <div className="flex justify-between items-start mb-4">
                  <CardTitle className="text-xl font-bold text-white">Nike Air Force 1</CardTitle>
                  <Badge className="bg-orange-500 text-black border-0 shadow-lg">Classic</Badge>
                </div>
                <CardDescription className="text-gray-300 mb-6">Timeless basketball sneaker that revolutionized streetwear</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-3xl font-black text-orange-500">€ 119.99</span>
                    <p className="text-sm text-gray-400">per pair</p>
                  </div>
                  <Button className="bg-orange-500 hover:bg-orange-600 text-black shadow-lg group-hover:scale-105 transition-transform duration-300 font-bold">Add to Cart</Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link href="/products">
              <Button size="lg" className="px-12 py-6 text-lg bg-orange-500 hover:bg-orange-600 text-black shadow-2xl hover:shadow-3xl transition-all duration-300 font-bold">
                Shop All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-6 py-3 bg-black text-white text-sm font-bold mb-6">ATHLETE STORIES</div>
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-black">
              What Athletes
              <br />
              <span className="text-orange-500">Say About Nike</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">Real stories from athletes who trust Nike to help them achieve their goals</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group p-8 bg-gray-50 border-2 border-gray-200 hover:border-orange-500 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="flex items-center mb-6">
                <div className="flex text-orange-500 text-lg">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="animate-pulse" style={{ animationDelay: `${i * 100}ms` }}>
                      ★
                    </span>
                  ))}
                </div>
                <span className="ml-3 text-sm font-medium text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-6 text-lg leading-relaxed italic">
                "The Air Max cushioning gives me the support I need for long training sessions. Nike quality is unmatched!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white font-bold text-lg mr-4 shadow-lg">MJ</div>
                <div>
                  <p className="font-semibold text-black text-lg">Marcus Johnson</p>
                  <p className="text-sm text-gray-600">Marathon Runner • 5 Years with Nike</p>
                </div>
              </div>
            </Card>

            <Card className="group p-8 bg-gray-50 border-2 border-gray-200 hover:border-orange-500 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="flex items-center mb-6">
                <div className="flex text-orange-500 text-lg">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="animate-pulse" style={{ animationDelay: `${i * 100}ms` }}>
                      ★
                    </span>
                  ))}
                </div>
                <span className="ml-3 text-sm font-medium text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-6 text-lg leading-relaxed italic">
                "Nike's innovation keeps me ahead of the competition. Every product delivers on performance and style."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white font-bold text-lg mr-4 shadow-lg">SL</div>
                <div>
                  <p className="font-semibold text-black text-lg">Sarah Lee</p>
                  <p className="text-sm text-gray-600">Basketball Player • Nike Athlete</p>
                </div>
              </div>
            </Card>

            <Card className="group p-8 bg-gray-50 border-2 border-gray-200 hover:border-orange-500 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="flex items-center mb-6">
                <div className="flex text-orange-500 text-lg">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="animate-pulse" style={{ animationDelay: `${i * 100}ms` }}>
                      ★
                    </span>
                  ))}
                </div>
                <span className="ml-3 text-sm font-medium text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-6 text-lg leading-relaxed italic">"From training to competition, Nike gear helps me perform at my best. Simply the best in sports!"</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white font-bold text-lg mr-4 shadow-lg">DR</div>
                <div>
                  <p className="font-semibold text-black text-lg">David Rodriguez</p>
                  <p className="text-sm text-gray-600">CrossFit Athlete • 3 Years with Nike</p>
                </div>
              </div>
            </Card>
          </div>

          <div className="text-center mt-12">
            <div className="inline-flex items-center px-6 py-3 bg-black text-white rounded-full font-bold shadow-lg">4.9/5 based on 50,000+ athlete reviews</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-orange-500 text-black overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-orange-600 to-orange-500"></div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-black text-white text-sm font-bold mb-8">JUST DO IT</div>

          <h2 className="text-4xl md:text-6xl font-black mb-6 text-black leading-tight">
            Ready to
            <br />
            <span className="text-white">Elevate Your Game?</span>
          </h2>

          <p className="text-xl md:text-2xl mb-12 text-black max-w-3xl mx-auto leading-relaxed font-medium">
            Join millions of athletes worldwide who choose Nike for performance, style, and innovation.
            <br className="hidden md:block" />
            Your journey to greatness starts here.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link href="/products">
              <Button size="lg" className="px-12 py-6 text-lg bg-black text-white hover:bg-gray-800 shadow-2xl hover:shadow-3xl transition-all duration-300 font-bold group">
                Start Shopping
                <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
              </Button>
            </Link>

            <Button
              size="lg"
              className="px-12 py-6 text-lg border-2 border-black bg-transparent text-black hover:bg-black hover:text-white shadow-2xl hover:shadow-3xl transition-all duration-300 font-bold">
              Join Nike
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-black/10 backdrop-blur-sm rounded-2xl p-6 border border-black/20">
              <div className="font-bold text-black mb-1">Free Shipping</div>
              <div className="text-black/80 text-sm">On orders over €50</div>
              <div className="text-black/60 text-xs mt-1">Worldwide delivery</div>
            </div>

            <div className="bg-black/10 backdrop-blur-sm rounded-2xl p-6 border border-black/20">
              <div className="font-bold text-black mb-1">30-Day Returns</div>
              <div className="text-black/80 text-sm">Easy returns & exchanges</div>
              <div className="text-black/60 text-xs mt-1">No questions asked</div>
            </div>

            <div className="bg-black/10 backdrop-blur-sm rounded-2xl p-6 border border-black/20">
              <div className="font-bold text-black mb-1">24/7 Support</div>
              <div className="text-black/80 text-sm">Nike customer service</div>
              <div className="text-black/60 text-xs mt-1">support@nike.com</div>
            </div>
          </div>
        </div>

        {/* Nike Logo */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 opacity-20">
          <svg width="80" height="40" viewBox="0 0 80 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 20 L25 8 L35 20 L45 8 L55 20" stroke="black" strokeWidth="2" fill="none" />
          </svg>
        </div>
      </section>
    </>
  );
}
