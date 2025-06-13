"use client"

import { useState } from "react"
import { Award, ThumbsUp, TrendingUp, Calendar } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import BottomNavigation from "@/components/bottom-navigation"

// Mock ranking data
const salesRankings = [
  {
    id: "premium-box",
    rank: 1,
    name: "高端精选水果礼盒",
    description: "8种进口水果组合",
    price: 398,
    sales: 1028,
    image: "/images/premium-box.jpg",
    badge: "爆款",
    badgeColor: "bg-red-500",
  },
  {
    id: "berries-box",
    rank: 2,
    name: "浆果鲜果礼盒",
    description: "草莓蓝莓覆盆子组合",
    price: 258,
    sales: 896,
    image: "/images/berries-box.jpg",
  },
  {
    id: "tropical-box",
    rank: 3,
    name: "热带水果礼盒",
    description: "芒果、菠萝、火龙果",
    price: 198,
    sales: 756,
    image: "/images/tropical-box.jpg",
  },
  {
    id: "mixed-box",
    rank: 4,
    name: "综合水果礼盒",
    description: "精选多种时令水果",
    price: 268,
    sales: 685,
    image: "/images/mixed-box.jpg",
  },
  {
    id: "citrus-box",
    rank: 5,
    name: "鲜橙柑橘礼盒",
    description: "多种柑橘类水果",
    price: 168,
    sales: 612,
    image: "/images/citrus-box.jpg",
  },
  {
    id: "apple-box",
    rank: 6,
    name: "精选苹果礼盒",
    description: "多国进口苹果组合",
    price: 228,
    sales: 589,
    image: "/images/apple-box.jpg",
  },
  {
    id: "dragon-fruit-box",
    rank: 7,
    name: "火龙果礼盒",
    description: "红白火龙果精选",
    price: 188,
    sales: 532,
    image: "/images/dragon-fruit-box.jpg",
  },
  {
    id: "melon-box",
    rank: 8,
    name: "精选瓜果礼盒",
    description: "多种瓜果组合",
    price: 218,
    sales: 498,
    image: "/images/melon-box.jpg",
  },
]

const reviewRankings = [
  {
    id: "premium-box",
    rank: 1,
    name: "高端精选水果礼盒",
    description: "8种进口水果组合",
    price: 398,
    rating: 4.9,
    reviewCount: 328,
    image: "/images/premium-box.jpg",
    badge: "好评如潮",
    badgeColor: "bg-red-500",
  },
  {
    id: "berries-box",
    rank: 2,
    name: "浆果鲜果礼盒",
    description: "草莓蓝莓覆盆子组合",
    price: 258,
    rating: 4.8,
    reviewCount: 296,
    image: "/images/berries-box.jpg",
  },
  {
    id: "apple-box",
    rank: 3,
    name: "精选苹果礼盒",
    description: "多国进口苹果组合",
    price: 228,
    rating: 4.8,
    reviewCount: 265,
    image: "/images/apple-box.jpg",
  },
  {
    id: "mixed-box",
    rank: 4,
    name: "综合水果礼盒",
    description: "精选多种时令水果",
    price: 268,
    rating: 4.7,
    reviewCount: 235,
    image: "/images/mixed-box.jpg",
  },
  {
    id: "tropical-box",
    rank: 5,
    name: "热带水果礼盒",
    description: "芒果、菠萝、火龙果",
    price: 198,
    rating: 4.7,
    reviewCount: 256,
    image: "/images/tropical-box.jpg",
  },
  {
    id: "citrus-box",
    rank: 6,
    name: "鲜橙柑橘礼盒",
    description: "多种柑橘类水果",
    price: 168,
    rating: 4.6,
    reviewCount: 212,
    image: "/images/citrus-box.jpg",
  },
  {
    id: "dragon-fruit-box",
    rank: 7,
    name: "火龙果礼盒",
    description: "红白火龙果精选",
    price: 188,
    rating: 4.6,
    reviewCount: 182,
    image: "/images/dragon-fruit-box.jpg",
  },
  {
    id: "melon-box",
    rank: 8,
    name: "精选瓜果礼盒",
    description: "多种瓜果组合",
    price: 218,
    rating: 4.5,
    reviewCount: 168,
    image: "/images/melon-box.jpg",
  },
]

const trendingRankings = [
  {
    id: "dragon-fruit-box",
    rank: 1,
    name: "火龙果礼盒",
    description: "红白火龙果精选",
    price: 188,
    growth: "+215%",
    image: "/images/dragon-fruit-box.jpg",
    badge: "飙升",
    badgeColor: "bg-purple-500",
  },
  {
    id: "tropical-box",
    rank: 2,
    name: "热带水果礼盒",
    description: "芒果、菠萝、火龙果",
    price: 198,
    growth: "+186%",
    image: "/images/tropical-box.jpg",
  },
  {
    id: "berries-box",
    rank: 3,
    name: "浆果鲜果礼盒",
    description: "草莓蓝莓覆盆子组合",
    price: 258,
    growth: "+152%",
    image: "/images/berries-box.jpg",
  },
  {
    id: "premium-box",
    rank: 4,
    name: "高端精选水果礼盒",
    description: "8种进口水果组合",
    price: 398,
    growth: "+128%",
    image: "/images/premium-box.jpg",
  },
  {
    id: "melon-box",
    rank: 5,
    name: "精选瓜果礼盒",
    description: "多种瓜果组合",
    price: 218,
    growth: "+112%",
    image: "/images/melon-box.jpg",
  },
  {
    id: "mixed-box",
    rank: 6,
    name: "综合水果礼盒",
    description: "精选多种时令水果",
    price: 268,
    growth: "+95%",
    image: "/images/mixed-box.jpg",
  },
  {
    id: "citrus-box",
    rank: 7,
    name: "鲜橙柑橘礼盒",
    description: "多种柑橘类水果",
    price: 168,
    growth: "+82%",
    image: "/images/citrus-box.jpg",
  },
  {
    id: "apple-box",
    rank: 8,
    name: "精选苹果礼盒",
    description: "多国进口苹果组合",
    price: 228,
    growth: "+76%",
    image: "/images/apple-box.jpg",
  },
]

const seasonalRankings = [
  {
    id: "tropical-box",
    rank: 1,
    name: "热带水果礼盒",
    description: "芒果、菠萝、火龙果",
    price: 198,
    image: "/images/tropical-box.jpg",
    badge: "当季",
    badgeColor: "bg-green-500",
  },
  {
    id: "berries-box",
    rank: 2,
    name: "浆果鲜果礼盒",
    description: "草莓蓝莓覆盆子组合",
    price: 258,
    image: "/images/berries-box.jpg",
  },
  {
    id: "dragon-fruit-box",
    rank: 3,
    name: "火龙果礼盒",
    description: "红白火龙果精选",
    price: 188,
    image: "/images/dragon-fruit-box.jpg",
  },
  {
    id: "melon-box",
    rank: 4,
    name: "精选瓜果礼盒",
    description: "多种瓜果组合",
    price: 218,
    image: "/images/melon-box.jpg",
  },
  {
    id: "premium-box",
    rank: 5,
    name: "高端精选水果礼盒",
    description: "8种进口水果组合",
    price: 398,
    image: "/images/premium-box.jpg",
  },
  {
    id: "mixed-box",
    rank: 6,
    name: "综合水果礼盒",
    description: "精选多种时令水果",
    price: 268,
    image: "/images/mixed-box.jpg",
  },
  {
    id: "citrus-box",
    rank: 7,
    name: "鲜橙柑橘礼盒",
    description: "多种柑橘类水果",
    price: 168,
    image: "/images/citrus-box.jpg",
  },
  {
    id: "apple-box",
    rank: 8,
    name: "精选苹果礼盒",
    description: "多国进口苹果组合",
    price: 228,
    image: "/images/apple-box.jpg",
  },
]

export default function Rankings() {
  const [timeRange, setTimeRange] = useState("week")

  return (
    <main className="pb-16">
      <header className="p-4 border-b sticky top-0 bg-white z-10">
        <h1 className="text-xl font-medium text-center">榜单</h1>
      </header>

      <div className="p-4">
        <div className="flex justify-between mb-4">
          <div className="flex gap-2">
            <Button variant={timeRange === "day" ? "default" : "outline"} size="sm" onClick={() => setTimeRange("day")}>
              日榜
            </Button>
            <Button
              variant={timeRange === "week" ? "default" : "outline"}
              size="sm"
              onClick={() => setTimeRange("week")}
            >
              周榜
            </Button>
            <Button
              variant={timeRange === "month" ? "default" : "outline"}
              size="sm"
              onClick={() => setTimeRange("month")}
            >
              月榜
            </Button>
          </div>
          <Button variant="ghost" size="sm">
            规则
          </Button>
        </div>

        <Tabs defaultValue="sales" className="w-full">
          <TabsList className="w-full grid grid-cols-4">
            <TabsTrigger value="sales" className="flex items-center gap-1">
              <Award className="w-4 h-4" />
              销量榜
            </TabsTrigger>
            <TabsTrigger value="reviews" className="flex items-center gap-1">
              <ThumbsUp className="w-4 h-4" />
              好评榜
            </TabsTrigger>
            <TabsTrigger value="trending" className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              飙升榜
            </TabsTrigger>
            <TabsTrigger value="seasonal" className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              当季榜
            </TabsTrigger>
          </TabsList>

          <TabsContent value="sales" className="mt-4">
            <div className="space-y-4">
              {salesRankings.map((item) => (
                <Link href={`/product/${item.id}`} key={item.id}>
                  <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                    <div
                      className={`flex-shrink-0 w-6 h-6 rounded-full ${
                        item.rank <= 3 ? "bg-orange-500 text-white" : "bg-muted text-muted-foreground"
                      } flex items-center justify-center text-sm font-medium`}
                    >
                      {item.rank}
                    </div>
                    <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
                      <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                      {item.badge && (
                        <Badge className={`absolute top-1 right-1 ${item.badgeColor || "bg-orange-500"}`}>
                          {item.badge}
                        </Badge>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-sm">{item.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-sm font-medium text-red-500">¥{item.price}</span>
                        <span className="text-xs text-muted-foreground">月销 {item.sales}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="mt-4">
            <div className="space-y-4">
              {reviewRankings.map((item) => (
                <Link href={`/product/${item.id}`} key={item.id}>
                  <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                    <div
                      className={`flex-shrink-0 w-6 h-6 rounded-full ${
                        item.rank <= 3 ? "bg-orange-500 text-white" : "bg-muted text-muted-foreground"
                      } flex items-center justify-center text-sm font-medium`}
                    >
                      {item.rank}
                    </div>
                    <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
                      <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                      {item.badge && (
                        <Badge className={`absolute top-1 right-1 ${item.badgeColor || "bg-orange-500"}`}>
                          {item.badge}
                        </Badge>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-sm">{item.name}</h3>
                      <div className="flex items-center mt-1">
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <svg
                              key={star}
                              xmlns="http://www.w3.org/2000/svg"
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill={star <= Math.round(item.rating) ? "currentColor" : "none"}
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className={star <= Math.round(item.rating) ? "text-amber-400" : "text-gray-300"}
                            >
                              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                            </svg>
                          ))}
                          <span className="text-xs ml-1">{item.rating}</span>
                        </div>
                        <span className="text-xs text-muted-foreground ml-2">{item.reviewCount}条评价</span>
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-sm font-medium text-red-500">¥{item.price}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="trending" className="mt-4">
            <div className="space-y-4">
              {trendingRankings.map((item) => (
                <Link href={`/product/${item.id}`} key={item.id}>
                  <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                    <div
                      className={`flex-shrink-0 w-6 h-6 rounded-full ${
                        item.rank <= 3 ? "bg-orange-500 text-white" : "bg-muted text-muted-foreground"
                      } flex items-center justify-center text-sm font-medium`}
                    >
                      {item.rank}
                    </div>
                    <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
                      <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                      {item.badge && (
                        <Badge className={`absolute top-1 right-1 ${item.badgeColor || "bg-orange-500"}`}>
                          {item.badge}
                        </Badge>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-sm">{item.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-sm font-medium text-red-500">¥{item.price}</span>
                        <span className="text-xs text-green-500 font-medium">{item.growth}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="seasonal" className="mt-4">
            <div className="space-y-4">
              {seasonalRankings.map((item) => (
                <Link href={`/product/${item.id}`} key={item.id}>
                  <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                    <div
                      className={`flex-shrink-0 w-6 h-6 rounded-full ${
                        item.rank <= 3 ? "bg-orange-500 text-white" : "bg-muted text-muted-foreground"
                      } flex items-center justify-center text-sm font-medium`}
                    >
                      {item.rank}
                    </div>
                    <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
                      <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                      {item.badge && (
                        <Badge className={`absolute top-1 right-1 ${item.badgeColor || "bg-orange-500"}`}>
                          {item.badge}
                        </Badge>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-sm">{item.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-sm font-medium text-red-500">¥{item.price}</span>
                        <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                          当季水果
                        </Badge>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNavigation />
    </main>
  )
}
