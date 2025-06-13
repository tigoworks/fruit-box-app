import { Sparkles, Gift, Calendar, Building2, Search, ShoppingCart } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import BottomNavigation from "@/components/bottom-navigation"
import CustomizationBanner from "@/components/customization-banner"
import SearchBar from "@/components/search-bar"

export default function Home() {
  return (
    <main className="pb-16">
      {/* Header */}
      <header className="p-4 border-b sticky top-0 bg-white z-10">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-medium">果礼</h1>
          <div className="flex items-center gap-2">
            <Link href="/search">
              <Button variant="ghost" size="icon">
                <Search className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0">2</Badge>
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Recommendations Tab Content */}
      <section className="pb-4">
        {/* Banner Slider */}
        <div className="relative w-full h-48 mb-6">
          <div className="absolute inset-0">
            <Image src="/images/banner-1.jpg" alt="Seasonal Fruit Boxes" fill className="object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent flex items-center">
            <div className="p-4 text-white">
              <h2 className="text-xl font-bold">夏季水果礼盒</h2>
              <p className="text-sm mt-1">精选新鲜水果，为您的礼物增添健康</p>
              <Button size="sm" className="mt-2 bg-white text-black hover:bg-white/90">
                立即选购
              </Button>
            </div>
          </div>
          <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1">
            <div className="h-1.5 w-6 rounded-full bg-white"></div>
            <div className="h-1.5 w-1.5 rounded-full bg-white/50"></div>
            <div className="h-1.5 w-1.5 rounded-full bg-white/50"></div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="px-4 mb-6">
          <SearchBar />
        </div>

        {/* Quick Categories */}
        <div className="px-4 mb-6">
          <div className="grid grid-cols-5 gap-2">
            {[
              { name: "新品", icon: "🆕", color: "bg-red-50" },
              { name: "热卖", icon: "🔥", color: "bg-orange-50" },
              { name: "礼盒", icon: "🎁", color: "bg-pink-50" },
              { name: "进口", icon: "🌍", color: "bg-blue-50" },
              { name: "全部", icon: "📋", color: "bg-green-50" },
            ].map((item) => (
              <Link href={`/category/${item.name}`} key={item.name} className="text-center">
                <div
                  className={`w-12 h-12 rounded-full ${item.color} flex items-center justify-center text-xl mx-auto mb-1`}
                >
                  {item.icon}
                </div>
                <span className="text-xs">{item.name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Customization Banner */}
        <div className="px-4 mb-6">
          <CustomizationBanner />
        </div>

        {/* Gift Scenarios */}
        <div className="px-4 mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-medium flex items-center">
              <Gift className="w-5 h-5 mr-1 text-rose-500" />
              送礼场景
            </h2>
            <Link href="/scenarios" className="text-sm text-muted-foreground">
              查看全部
            </Link>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {[
              { name: "生日祝福", icon: "🎂", image: "/images/scenario-birthday.jpg" },
              { name: "商务拜访", icon: "🤝", image: "/images/scenario-business.jpg" },
              { name: "探病慰问", icon: "🏥", image: "/images/scenario-hospital.jpg" },
              { name: "节日庆典", icon: "🎉", image: "/images/scenario-festival.jpg" },
            ].map((item) => (
              <Link href={`/scenarios/${item.name}`} key={item.name} className="flex flex-col items-center">
                <div className="relative w-16 h-16 rounded-full overflow-hidden mb-1">
                  <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 text-white text-2xl">
                    {item.icon}
                  </div>
                </div>
                <span className="text-xs">{item.name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Today's Hot Products */}
        <div className="px-4 mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-medium flex items-center">
              <Sparkles className="w-5 h-5 mr-1 text-amber-500" />
              今日爆款
            </h2>
            <Link href="/hot-products" className="text-sm text-muted-foreground">
              查看全部
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Link href="/product/premium-box">
              <Card className="overflow-hidden border-none shadow-sm">
                <div className="relative h-36 w-full">
                  <Image src="/images/premium-box.jpg" alt="高端水果礼盒" fill className="object-cover" />
                  <Badge className="absolute top-2 left-2 bg-red-500">限时特惠</Badge>
                </div>
                <CardContent className="p-3">
                  <h3 className="font-medium text-sm line-clamp-1">高端精选水果礼盒</h3>
                  <p className="text-xs text-muted-foreground mt-1">8种进口水果组合</p>
                  <div className="flex items-center justify-between mt-2">
                    <div>
                      <span className="text-sm font-medium text-red-500">¥398</span>
                      <span className="text-xs text-muted-foreground line-through ml-1">¥498</span>
                    </div>
                    <span className="text-xs text-muted-foreground">已售 528</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
            <Link href="/product/berries-box">
              <Card className="overflow-hidden border-none shadow-sm">
                <div className="relative h-36 w-full">
                  <Image src="/images/berries-box.jpg" alt="浆果礼盒" fill className="object-cover" />
                  <Badge className="absolute top-2 left-2 bg-orange-500">热卖</Badge>
                </div>
                <CardContent className="p-3">
                  <h3 className="font-medium text-sm line-clamp-1">浆果鲜果礼盒</h3>
                  <p className="text-xs text-muted-foreground mt-1">草莓蓝莓覆盆子组合</p>
                  <div className="flex items-center justify-between mt-2">
                    <div>
                      <span className="text-sm font-medium text-red-500">¥258</span>
                    </div>
                    <span className="text-xs text-muted-foreground">已售 312</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>

        {/* Seasonal Section */}
        <div className="mb-6">
          <div className="px-4 flex items-center justify-between mb-3">
            <h2 className="text-lg font-medium flex items-center">
              <Calendar className="w-5 h-5 mr-1 text-emerald-500" />
              节令专区
            </h2>
            <Link href="/seasonal" className="text-sm text-muted-foreground">
              查看全部
            </Link>
          </div>

          <div className="flex gap-3 overflow-x-auto pl-4 pb-2 scrollbar-hide">
            {[
              { name: "芒果", image: "/images/mango.jpg" },
              { name: "荔枝", image: "/images/lychee.jpg" },
              { name: "西瓜", image: "/images/watermelon.jpg" },
              { name: "樱桃", image: "/images/cherry.jpg" },
              { name: "蓝莓", image: "/images/blueberry.jpg" },
              { name: "草莓", image: "/images/strawberry.jpg" },
            ].map((item) => (
              <Link href={`/seasonal/${item.name}`} key={item.name} className="flex-shrink-0 w-32">
                <div className="relative h-32 w-32 rounded-full overflow-hidden mb-2">
                  <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                </div>
                <p className="text-xs text-center">{item.name}当季</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Corporate Gifting */}
        <div className="px-4 mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-medium flex items-center">
              <Building2 className="w-5 h-5 mr-1 text-blue-500" />
              企业团购
            </h2>
            <Link href="/corporate" className="text-sm text-muted-foreground">
              查看方案
            </Link>
          </div>

          <div className="relative w-full h-32 rounded-lg overflow-hidden">
            <Image src="/images/corporate.jpg" alt="企业团购" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent flex items-center">
              <div className="p-4 text-white">
                <h3 className="text-lg font-bold">企业定制礼盒</h3>
                <p className="text-xs mt-1">专属定制，批量优惠</p>
                <Button
                  size="sm"
                  variant="outline"
                  className="mt-2 border-white text-white hover:bg-white hover:text-black"
                >
                  立即咨询
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Popular Recommendations */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-medium">热门推荐</h2>
            <Link href="/popular" className="text-sm text-muted-foreground">
              查看全部
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              {
                id: "tropical-box",
                name: "热带水果礼盒",
                desc: "芒果、菠萝、火龙果",
                price: 198,
                sales: 256,
                image: "/images/tropical-box.jpg",
                badge: "新品",
                badgeColor: "bg-green-500",
              },
              {
                id: "citrus-box",
                name: "鲜橙柑橘礼盒",
                desc: "多种柑橘类水果",
                price: 168,
                sales: 312,
                image: "/images/citrus-box.jpg",
              },
              {
                id: "apple-box",
                name: "精选苹果礼盒",
                desc: "多国进口苹果组合",
                price: 228,
                sales: 189,
                image: "/images/apple-box.jpg",
                badge: "限量",
                badgeColor: "bg-purple-500",
              },
              {
                id: "mixed-box",
                name: "综合水果礼盒",
                desc: "精选多种时令水果",
                price: 268,
                sales: 235,
                image: "/images/mixed-box.jpg",
              },
            ].map((item) => (
              <Link href={`/product/${item.id}`} key={item.id}>
                <Card className="overflow-hidden border-none shadow-sm">
                  <div className="relative h-36 w-full">
                    <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                    {item.badge && (
                      <Badge className={`absolute top-2 left-2 ${item.badgeColor || "bg-orange-500"}`}>
                        {item.badge}
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-3">
                    <h3 className="font-medium text-sm line-clamp-1">{item.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm font-medium text-red-500">¥{item.price}</span>
                      <span className="text-xs text-muted-foreground">已售 {item.sales}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </main>
  )
}
