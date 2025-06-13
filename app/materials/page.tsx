"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Heart, Download, Share2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import BottomNavigation from "@/components/bottom-navigation"

export default function Materials() {
  const [activeCategory, setActiveCategory] = useState("all")
  const { toast } = useToast()

  const categories = [
    { id: "all", name: "全部" },
    { id: "packaging", name: "礼盒包装" },
    { id: "copywriting", name: "推广文案" },
    { id: "posters", name: "海报设计" },
    { id: "operations", name: "门店运营" },
    { id: "news", name: "行业资讯" },
  ]

  const handleFavorite = (e: React.MouseEvent, name: string) => {
    e.preventDefault()
    e.stopPropagation()
    toast({
      title: "已添加到收藏",
      description: `${name}已添加到您的收藏夹`,
    })
  }

  const handleDownload = (e: React.MouseEvent, name: string) => {
    e.preventDefault()
    e.stopPropagation()
    toast({
      title: "下载成功",
      description: `${name}已成功下载`,
    })
  }

  const handleShare = (e: React.MouseEvent, name: string) => {
    e.preventDefault()
    e.stopPropagation()
    toast({
      title: "分享成功",
      description: `${name}的链接已复制到剪贴板`,
    })
  }

  return (
    <main className="pb-16">
      <header className="p-4 border-b sticky top-0 bg-white z-10">
        <h1 className="text-xl font-medium text-center">素材</h1>
      </header>

      <div className="p-4">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input placeholder="搜索素材..." className="pl-9" />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "outline"}
              className="flex-shrink-0"
              size="sm"
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name}
            </Button>
          ))}
        </div>

        <Tabs defaultValue="popular" className="w-full">
          <TabsList className="w-full grid grid-cols-3">
            <TabsTrigger value="popular">热门推荐</TabsTrigger>
            <TabsTrigger value="latest">最新上传</TabsTrigger>
            <TabsTrigger value="collected">收藏最多</TabsTrigger>
          </TabsList>

          <TabsContent value="popular" className="mt-4 space-y-6">
            {/* Packaging Materials */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-medium">礼盒包装</h2>
                <Link href="/materials/packaging" className="text-sm text-muted-foreground">
                  查看全部
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    id: 1,
                    name: "高档水果礼盒设计",
                    desc: "适合商务送礼场合",
                    image: "/images/packaging-1.jpg",
                    hot: true,
                  },
                  {
                    id: 2,
                    name: "简约风水果礼盒",
                    desc: "清新自然风格",
                    image: "/images/packaging-2.jpg",
                  },
                  {
                    id: 3,
                    name: "节日特别款礼盒",
                    desc: "喜庆节日氛围",
                    image: "/images/packaging-3.jpg",
                  },
                  {
                    id: 4,
                    name: "环保材质礼盒",
                    desc: "可持续环保设计",
                    image: "/images/packaging-4.jpg",
                  },
                ].map((item) => (
                  <Link href={`/materials/packaging/${item.id}`} key={item.id}>
                    <Card className="overflow-hidden border-none shadow-sm group">
                      <div className="relative h-36 w-full">
                        <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                        {item.hot && <Badge className="absolute top-2 left-2 bg-red-500">热门</Badge>}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                          <Button
                            size="icon"
                            variant="secondary"
                            className="h-8 w-8 rounded-full"
                            onClick={(e) => handleFavorite(e, item.name)}
                          >
                            <Heart className="h-4 w-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="secondary"
                            className="h-8 w-8 rounded-full"
                            onClick={(e) => handleDownload(e, item.name)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="secondary"
                            className="h-8 w-8 rounded-full"
                            onClick={(e) => handleShare(e, item.name)}
                          >
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <CardContent className="p-3">
                        <h3 className="font-medium text-sm line-clamp-1">{item.name}</h3>
                        <div className="flex items-center justify-between mt-1">
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                          <span className="text-xs text-muted-foreground">已用 {100 + item.id * 50}次</span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>

            {/* Marketing Copy */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-medium">推广文案</h2>
                <Link href="/materials/copywriting" className="text-sm text-muted-foreground">
                  查看全部
                </Link>
              </div>
              <div className="grid gap-3">
                {[
                  {
                    id: 1,
                    title: "端午节水果礼盒促销文案",
                    content:
                      "端午佳节，情意相传。精选时令水果，搭配精美包装，让您的心意更加鲜明。现在下单，享受全场8折优惠，还有机会获得精美香囊一份...",
                    date: "2023-06-10",
                    usage: 320,
                  },
                  {
                    id: 2,
                    title: "父亲节感恩水果礼盒文案",
                    content:
                      "父爱如山，感恩永恒。精选优质水果，营养健康，是父亲节送礼的绝佳选择。现在购买父亲节专属礼盒，即送精美贺卡一张，让爱更有仪式感...",
                    date: "2023-06-12",
                    usage: 280,
                  },
                  {
                    id: 3,
                    title: "企业团购水果礼盒推广文案",
                    content:
                      "企业福利，健康先行。为员工选择健康水果礼盒，提升企业形象，关爱员工健康。现推出企业团购专属方案，数量越多优惠越大，还可定制企业LOGO...",
                    date: "2023-06-15",
                    usage: 210,
                  },
                ].map((item) => (
                  <Link href={`/materials/copywriting/${item.id}`} key={item.id}>
                    <Card className="overflow-hidden border-none shadow-sm group">
                      <CardContent className="p-3">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-medium text-sm">{item.title}</h3>
                          <Badge variant="outline" className="text-xs">
                            文案
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.content}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-muted-foreground">{item.date}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground">已用 {item.usage}次</span>
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-6 w-6"
                              onClick={(e) => handleFavorite(e, item.title)}
                            >
                              <Heart className="h-3 w-3" />
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-6 w-6"
                              onClick={(e) => handleDownload(e, item.title)}
                            >
                              <Download className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>

            {/* Poster Designs */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-medium">海报设计</h2>
                <Link href="/materials/posters" className="text-sm text-muted-foreground">
                  查看全部
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    id: 1,
                    name: "夏日水果促销海报",
                    desc: "清新夏日风格",
                    image: "/images/poster-1.jpg",
                    hot: true,
                  },
                  {
                    id: 2,
                    name: "高端水果礼盒海报",
                    desc: "商务送礼首选",
                    image: "/images/poster-2.jpg",
                  },
                  {
                    id: 3,
                    name: "水果店开业海报",
                    desc: "开业大吉模板",
                    image: "/images/poster-3.jpg",
                  },
                  {
                    id: 4,
                    name: "节日特惠水果海报",
                    desc: "节日促销必备",
                    image: "/images/poster-4.jpg",
                  },
                ].map((item) => (
                  <Link href={`/materials/posters/${item.id}`} key={item.id}>
                    <Card className="overflow-hidden border-none shadow-sm group">
                      <div className="relative h-48 w-full">
                        <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                        {item.hot && <Badge className="absolute top-2 left-2 bg-red-500">热门</Badge>}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                          <Button
                            size="icon"
                            variant="secondary"
                            className="h-8 w-8 rounded-full"
                            onClick={(e) => handleFavorite(e, item.name)}
                          >
                            <Heart className="h-4 w-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="secondary"
                            className="h-8 w-8 rounded-full"
                            onClick={(e) => handleDownload(e, item.name)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="secondary"
                            className="h-8 w-8 rounded-full"
                            onClick={(e) => handleShare(e, item.name)}
                          >
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <CardContent className="p-3">
                        <h3 className="font-medium text-sm line-clamp-1">{item.name}</h3>
                        <div className="flex items-center justify-between mt-1">
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                          <span className="text-xs text-muted-foreground">已用 {80 + item.id * 40}次</span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>

            {/* Store Operations */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-medium">门店运营</h2>
                <Link href="/materials/operations" className="text-sm text-muted-foreground">
                  查看全部
                </Link>
              </div>
              <div className="grid gap-3">
                {[
                  {
                    id: 1,
                    title: "水果店铺客流提升指南",
                    content: "如何提高水果店客流量和复购率，打造高效运营模式，提升顾客满意度...",
                    date: "2023-05-16",
                    reads: 250,
                    image: "/images/operation-1.jpg",
                  },
                  {
                    id: 2,
                    title: "水果礼盒销售技巧大全",
                    content: "专业水果礼盒销售话术、陈列技巧和促销方案，提升转化率和客单价...",
                    date: "2023-05-18",
                    reads: 320,
                    image: "/images/operation-2.jpg",
                  },
                ].map((item) => (
                  <Link href={`/materials/operations/${item.id}`} key={item.id}>
                    <Card className="overflow-hidden border-none shadow-sm">
                      <CardContent className="p-3 flex gap-3">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="font-medium text-sm line-clamp-1">{item.title}</h3>
                            <Badge variant="outline" className="text-xs">
                              指南
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.content}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs text-muted-foreground">{item.date}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-muted-foreground">已读 {item.reads}次</span>
                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-6 w-6"
                                onClick={(e) => handleFavorite(e, item.title)}
                              >
                                <Heart className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                        <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
                          <Image
                            src={item.image || "/placeholder.svg"}
                            alt={item.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>

            {/* Industry News */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-medium">行业资讯</h2>
                <Link href="/materials/news" className="text-sm text-muted-foreground">
                  查看全部
                </Link>
              </div>
              <div className="grid gap-3">
                {[
                  {
                    id: 1,
                    title: "2023年水果礼盒行业发展趋势分析",
                    content: "随着消费升级，水果礼盒市场需求持续增长，个性化定制成为新趋势...",
                    date: "2023-06-16",
                    image: "/images/news-1.jpg",
                  },
                  {
                    id: 2,
                    title: "进口水果市场分析与预测",
                    content: "全球水果贸易形势分析，进口水果价格走势及市场需求变化趋势...",
                    date: "2023-06-17",
                    image: "/images/news-2.jpg",
                  },
                  {
                    id: 3,
                    title: "水果电商平台发展现状与未来",
                    content: "水果电商平台竞争格局分析，线上线下融合成为主流模式...",
                    date: "2023-06-18",
                    image: "/images/news-3.jpg",
                  },
                ].map((item) => (
                  <Link href={`/materials/news/${item.id}`} key={item.id}>
                    <Card className="overflow-hidden border-none shadow-sm">
                      <CardContent className="p-3 flex gap-3">
                        <div className="flex-1">
                          <h3 className="font-medium text-sm line-clamp-2">{item.title}</h3>
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.content}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs text-muted-foreground">{item.date}</span>
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-6 w-6"
                              onClick={(e) => handleFavorite(e, item.title)}
                            >
                              <Heart className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                        <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
                          <Image
                            src={item.image || "/placeholder.svg"}
                            alt={item.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="latest" className="mt-4">
            <div className="grid gap-4">
              {[
                {
                  id: 1,
                  title: "夏季水果促销策略指南",
                  type: "指南",
                  typeColor: "bg-purple-50 text-purple-700 border-purple-200",
                  date: "2023-06-20",
                  image: "/images/operation-1.jpg",
                  isNew: true,
                },
                {
                  id: 2,
                  title: "高端水果礼盒包装设计",
                  type: "包装",
                  typeColor: "bg-green-50 text-green-700 border-green-200",
                  date: "2023-06-19",
                  image: "/images/packaging-1.jpg",
                  isNew: true,
                },
                {
                  id: 3,
                  title: "水果行业最新消费趋势报告",
                  type: "资讯",
                  typeColor: "bg-blue-50 text-blue-700 border-blue-200",
                  date: "2023-06-18",
                  image: "/images/news-1.jpg",
                  isNew: true,
                },
                {
                  id: 4,
                  title: "端午节水果礼盒促销海报",
                  type: "海报",
                  typeColor: "bg-orange-50 text-orange-700 border-orange-200",
                  date: "2023-06-17",
                  image: "/images/poster-1.jpg",
                },
                {
                  id: 5,
                  title: "父亲节感恩水果礼盒文案",
                  type: "文案",
                  typeColor: "bg-red-50 text-red-700 border-red-200",
                  date: "2023-06-16",
                  image: "/images/news-2.jpg",
                },
                {
                  id: 6,
                  title: "水果店铺陈列与布局指南",
                  type: "指南",
                  typeColor: "bg-purple-50 text-purple-700 border-purple-200",
                  date: "2023-06-15",
                  image: "/images/operation-2.jpg",
                },
              ].map((item) => (
                <Card key={item.id} className="overflow-hidden border-none shadow-sm">
                  <CardContent className="p-3 flex gap-3">
                    <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
                      <Image src={item.image || "/placeholder.svg"} alt={item.title} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium text-sm line-clamp-1">{item.title}</h3>
                        <Badge variant="outline" className={`text-xs ${item.typeColor}`}>
                          {item.type}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                        {item.type === "指南"
                          ? "最新门店运营策略和管理技巧，提升经营效率..."
                          : item.type === "包装"
                            ? "精美礼盒包装设计，提升产品档次，增加顾客购买欲望..."
                            : item.type === "资讯"
                              ? "最新水果行业动态和市场趋势分析，帮助您把握市场脉搏..."
                              : item.type === "海报"
                                ? "最新节日促销海报设计，吸引顾客眼球..."
                                : "精心撰写的营销文案，提升转化率..."}
                      </p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs text-muted-foreground">{item.date}</span>
                        {item.isNew && <span className="text-xs text-green-500">NEW</span>}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="collected" className="mt-4">
            <div className="grid gap-4">
              {[
                {
                  id: 1,
                  title: "高端水果礼盒包装设计",
                  type: "包装",
                  typeColor: "bg-green-50 text-green-700 border-green-200",
                  image: "/images/packaging-1.jpg",
                  favorites: 450,
                  date: "2023-05-12",
                },
                {
                  id: 2,
                  title: "夏日水果促销海报",
                  type: "海报",
                  typeColor: "bg-orange-50 text-orange-700 border-orange-200",
                  image: "/images/poster-1.jpg",
                  favorites: 380,
                  date: "2023-05-15",
                },
                {
                  id: 3,
                  title: "水果店铺客流提升指南",
                  type: "指南",
                  typeColor: "bg-purple-50 text-purple-700 border-purple-200",
                  image: "/images/operation-1.jpg",
                  favorites: 320,
                  date: "2023-05-18",
                },
                {
                  id: 4,
                  title: "端午节水果礼盒促销文案",
                  type: "文案",
                  typeColor: "bg-red-50 text-red-700 border-red-200",
                  image: "/images/news-2.jpg",
                  favorites: 290,
                  date: "2023-05-20",
                },
                {
                  id: 5,
                  title: "水果礼盒行业发展趋势分析",
                  type: "资讯",
                  typeColor: "bg-blue-50 text-blue-700 border-blue-200",
                  image: "/images/news-1.jpg",
                  favorites: 260,
                  date: "2023-05-22",
                },
                {
                  id: 6,
                  title: "简约风水果礼盒设计",
                  type: "包装",
                  typeColor: "bg-green-50 text-green-700 border-green-200",
                  image: "/images/packaging-2.jpg",
                  favorites: 230,
                  date: "2023-05-25",
                },
              ].map((item) => (
                <Card key={item.id} className="overflow-hidden border-none shadow-sm">
                  <CardContent className="p-3 flex gap-3">
                    <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
                      <Image src={item.image || "/placeholder.svg"} alt={item.title} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium text-sm line-clamp-1">{item.title}</h3>
                        <Badge variant="outline" className={`text-xs ${item.typeColor}`}>
                          {item.type}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                        {item.type === "指南"
                          ? "实用门店运营技巧，提升销售额和客户满意度..."
                          : item.type === "包装"
                            ? "精美礼盒包装设计，提升产品档次，增加顾客购买欲望..."
                            : item.type === "资讯"
                              ? "水果行业最新动态和市场趋势分析，帮助您把握市场脉搏..."
                              : item.type === "海报"
                                ? "吸睛海报设计，提高店铺曝光率和客流量..."
                                : "精心撰写的营销文案，提升转化率..."}
                      </p>
                      <div className="flex items-center justify-between mt-1">
                        <div className="flex items-center">
                          <Heart className="h-3 w-3 fill-red-500 text-red-500 mr-1" />
                          <span className="text-xs text-muted-foreground">{item.favorites}人收藏</span>
                        </div>
                        <span className="text-xs text-muted-foreground">{item.date}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNavigation />
    </main>
  )
}
