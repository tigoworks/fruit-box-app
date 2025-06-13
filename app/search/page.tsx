"use client"

import { useState, useEffect } from "react"
import { ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import SearchBar from "@/components/search-bar"
import BottomNavigation from "@/components/bottom-navigation"

// Mock product data - in a real app this would come from an API
const allProducts = [
  {
    id: "premium-box",
    name: "高端精选水果礼盒",
    description: "精选8种进口优质水果",
    price: 398,
    image: "/images/premium-box.jpg",
    tags: ["高端", "进口", "商务礼品"],
    badge: "限时特惠",
    badgeColor: "bg-red-500",
  },
  {
    id: "berries-box",
    name: "浆果鲜果礼盒",
    description: "草莓蓝莓覆盆子组合",
    price: 258,
    image: "/images/berries-box.jpg",
    tags: ["浆果", "健康", "新鲜"],
    badge: "热卖",
    badgeColor: "bg-orange-500",
  },
  {
    id: "tropical-box",
    name: "热带水果礼盒",
    description: "芒果、菠萝、火龙果",
    price: 198,
    image: "/images/tropical-box.jpg",
    tags: ["热带", "夏季", "新鲜"],
    badge: "新品",
    badgeColor: "bg-green-500",
  },
  {
    id: "citrus-box",
    name: "鲜橙柑橘礼盒",
    description: "多种柑橘类水果",
    price: 168,
    image: "/images/citrus-box.jpg",
    tags: ["柑橘", "维C", "冬季"],
  },
  {
    id: "apple-box",
    name: "精选苹果礼盒",
    description: "多国进口苹果组合",
    price: 228,
    image: "/images/apple-box.jpg",
    tags: ["苹果", "进口", "精选"],
    badge: "限量",
    badgeColor: "bg-purple-500",
  },
  {
    id: "mixed-box",
    name: "综合水果礼盒",
    description: "精选多种时令水果",
    price: 268,
    image: "/images/mixed-box.jpg",
    tags: ["综合", "时令", "家庭装"],
  },
]

export default function SearchPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  const [searchResults, setSearchResults] = useState<typeof allProducts>([])

  useEffect(() => {
    if (query) {
      // Simple search implementation - in a real app this would be a server-side search
      const results = allProducts.filter(
        (product) =>
          product.name.toLowerCase().includes(query.toLowerCase()) ||
          product.description.toLowerCase().includes(query.toLowerCase()) ||
          product.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase())),
      )
      setSearchResults(results)
    } else {
      setSearchResults(allProducts)
    }
  }, [query])

  return (
    <main className="pb-16">
      {/* Header */}
      <header className="p-4 border-b sticky top-0 bg-white z-10 flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <SearchBar />
        </div>
      </header>

      {/* Search Results */}
      <section className="p-4">
        {query && (
          <div className="mb-4">
            <h2 className="text-lg font-medium">
              "{query}" 的搜索结果 ({searchResults.length})
            </h2>
          </div>
        )}

        {searchResults.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="relative w-24 h-24 mb-4">
              <Image src="/images/empty-search.png" alt="没有搜索结果" fill />
            </div>
            <p className="text-muted-foreground mb-6">没有找到相关商品，请尝试其他关键词</p>
            <Button onClick={() => router.push("/")}>返回首页</Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {searchResults.map((product) => (
              <Link href={`/product/${product.id}`} key={product.id}>
                <Card className="overflow-hidden border-none shadow-sm">
                  <div className="relative h-36 w-full">
                    <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
                    {product.badge && (
                      <Badge className={`absolute top-2 left-2 ${product.badgeColor || "bg-orange-500"}`}>
                        {product.badge}
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-3">
                    <h3 className="font-medium text-sm line-clamp-1">{product.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{product.description}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm font-medium text-red-500">¥{product.price}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </main>
  )
}
