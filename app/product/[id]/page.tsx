"use client"

import { useState } from "react"
import { ArrowLeft, Heart, Share2, Star, Truck, Shield, MessageCircle, Plus, Minus } from "lucide-react"
import Image from "next/image"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import ProductReviews from "@/components/product-reviews"
import RelatedProducts from "@/components/related-products"

// Mock product data - in a real app this would come from an API
const products = {
  "premium-box": {
    id: "premium-box",
    name: "高端精选水果礼盒",
    description:
      "精选8种进口优质水果，包括新西兰奇异果、泰国山竹、美国车厘子等高端水果，适合商务送礼、重要节日庆祝等场合。",
    price: 398,
    originalPrice: 498,
    discount: "8折",
    rating: 4.9,
    reviewCount: 128,
    sales: 528,
    stock: 50,
    images: [
      "/images/premium-box.jpg",
      "/images/premium-box-detail-1.jpg",
      "/images/premium-box-detail-2.jpg",
      "/images/premium-box-detail-3.jpg",
    ],
    tags: ["高端", "进口", "商务礼品"],
    specifications: [
      { name: "包装", value: "高档礼盒包装" },
      { name: "保质期", value: "7天（常温）" },
      { name: "配送", value: "全国配送（部分偏远地区除外）" },
      { name: "产地", value: "多国进口" },
      { name: "储存方式", value: "0-4℃冷藏保存" },
    ],
    contents: [
      { name: "新西兰奇异果", quantity: "2个" },
      { name: "泰国山竹", quantity: "4个" },
      { name: "美国车厘子", quantity: "200g" },
      { name: "澳大利亚葡萄", quantity: "1串" },
      { name: "墨西哥牛油果", quantity: "2个" },
      { name: "智利蓝莓", quantity: "1盒" },
      { name: "日本富士苹果", quantity: "2个" },
      { name: "泰国龙眼", quantity: "200g" },
    ],
    badge: "限时特惠",
    badgeColor: "bg-red-500",
  },
  "berries-box": {
    id: "berries-box",
    name: "浆果鲜果礼盒",
    description: "精选新鲜浆果，包括草莓、蓝莓、覆盆子和黑莓，富含抗氧化物质，适合健康送礼、家庭分享。",
    price: 258,
    originalPrice: 258,
    discount: null,
    rating: 4.8,
    reviewCount: 96,
    sales: 312,
    stock: 30,
    images: [
      "/images/berries-box.jpg",
      "/images/berries-detail-1.jpg",
      "/images/berries-detail-2.jpg",
      "/images/berries-detail-3.jpg",
    ],
    tags: ["浆果", "健康", "新鲜"],
    specifications: [
      { name: "包装", value: "精美礼盒包装" },
      { name: "保质期", value: "3天（冷藏）" },
      { name: "配送", value: "全国配送（部分偏远地区除外）" },
      { name: "产地", value: "国产/进口" },
      { name: "储存方式", value: "0-4℃冷藏保存" },
    ],
    contents: [
      { name: "草莓", quantity: "250g" },
      { name: "蓝莓", quantity: "125g" },
      { name: "覆盆子", quantity: "125g" },
      { name: "黑莓", quantity: "125g" },
    ],
    badge: "热卖",
    badgeColor: "bg-orange-500",
  },
  "tropical-box": {
    id: "tropical-box",
    name: "热带水果礼盒",
    description: "精选热带水果，包括芒果、菠萝、火龙果等，口感香甜，适合夏季送礼、家庭享用。",
    price: 198,
    originalPrice: 198,
    discount: null,
    rating: 4.7,
    reviewCount: 85,
    sales: 256,
    stock: 40,
    images: [
      "/images/tropical-box.jpg",
      "/images/tropical-detail-1.jpg",
      "/images/tropical-detail-2.jpg",
      "/images/tropical-detail-3.jpg",
    ],
    tags: ["热带", "夏季", "新鲜"],
    specifications: [
      { name: "包装", value: "精美礼盒包装" },
      { name: "保质期", value: "5天（常温）" },
      { name: "配送", value: "全国配送（部分偏远地区除外）" },
      { name: "产地", value: "国产/进口" },
      { name: "储存方式", value: "常温/冷藏保存" },
    ],
    contents: [
      { name: "芒果", quantity: "2个" },
      { name: "菠萝", quantity: "1个" },
      { name: "火龙果", quantity: "2个" },
      { name: "香蕉", quantity: "1串" },
      { name: "椰子", quantity: "1个" },
    ],
    badge: "新品",
    badgeColor: "bg-green-500",
  },
  "citrus-box": {
    id: "citrus-box",
    name: "鲜橙柑橘礼盒",
    description: "精选多种柑橘类水果，包括脐橙、柚子、金桔等，富含维生素C，适合冬季送礼、亲友分享。",
    price: 168,
    originalPrice: 168,
    discount: null,
    rating: 4.6,
    reviewCount: 72,
    sales: 312,
    stock: 35,
    images: [
      "/images/citrus-box.jpg",
      "/images/citrus-detail-1.jpg",
      "/images/citrus-detail-2.jpg",
      "/images/citrus-detail-3.jpg",
    ],
    tags: ["柑橘", "维C", "冬季"],
    specifications: [
      { name: "包装", value: "精美礼盒包装" },
      { name: "保质期", value: "7天（常温）" },
      { name: "配送", value: "全国配送（部分偏远地区除外）" },
      { name: "产地", value: "国产优选" },
      { name: "储存方式", value: "常温保存" },
    ],
    contents: [
      { name: "脐橙", quantity: "4个" },
      { name: "柚子", quantity: "1个" },
      { name: "金桔", quantity: "500g" },
      { name: "蜜橘", quantity: "6个" },
    ],
  },
  "apple-box": {
    id: "apple-box",
    name: "精选苹果礼盒",
    description: "精选多国进口苹果，包括日本富士、美国红蛇果、新西兰皇后等，口感脆甜，适合商务送礼、家庭分享。",
    price: 228,
    originalPrice: 228,
    discount: null,
    rating: 4.8,
    reviewCount: 65,
    sales: 189,
    stock: 25,
    images: [
      "/images/apple-box.jpg",
      "/images/apple-detail-1.jpg",
      "/images/apple-detail-2.jpg",
      "/images/apple-detail-3.jpg",
    ],
    tags: ["苹果", "进口", "精选"],
    specifications: [
      { name: "包装", value: "精美礼盒包装" },
      { name: "保质期", value: "15天（常温）" },
      { name: "配送", value: "全国配送（部分偏远地区除外）" },
      { name: "产地", value: "多国进口" },
      { name: "储存方式", value: "常温/冷藏保存" },
    ],
    contents: [
      { name: "日本富士苹果", quantity: "4个" },
      { name: "美国红蛇果", quantity: "4个" },
      { name: "新西兰皇后苹果", quantity: "4个" },
    ],
    badge: "限量",
    badgeColor: "bg-purple-500",
  },
  "mixed-box": {
    id: "mixed-box",
    name: "综合水果礼盒",
    description: "精选多种时令水果，搭配均衡，口感丰富，适合家庭分享、朋友聚会。",
    price: 268,
    originalPrice: 268,
    discount: null,
    rating: 4.7,
    reviewCount: 78,
    sales: 235,
    stock: 45,
    images: [
      "/images/mixed-box.jpg",
      "/images/mixed-detail-1.jpg",
      "/images/mixed-detail-2.jpg",
      "/images/mixed-detail-3.jpg",
    ],
    tags: ["综合", "时令", "家庭装"],
    specifications: [
      { name: "包装", value: "精美礼盒包装" },
      { name: "保质期", value: "7天（常温）" },
      { name: "配送", value: "全国配送（部分偏远地区除外）" },
      { name: "产地", value: "国产/进口" },
      { name: "储存方式", value: "常温/冷藏保存" },
    ],
    contents: [
      { name: "苹果", quantity: "3个" },
      { name: "橙子", quantity: "3个" },
      { name: "猕猴桃", quantity: "3个" },
      { name: "葡萄", quantity: "1串" },
      { name: "香蕉", quantity: "1串" },
      { name: "梨", quantity: "2个" },
    ],
  },
}

export default function ProductPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [quantity, setQuantity] = useState(1)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)

  const productId = params.id as string
  const product = products[productId]

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-2xl font-bold mb-4">产品不存在</h1>
        <Button onClick={() => router.push("/")}>返回首页</Button>
      </div>
    )
  }

  const handleAddToCart = () => {
    toast({
      title: "已添加到购物车",
      description: `${product.name} x ${quantity}`,
    })
  }

  const handleBuyNow = () => {
    router.push(`/checkout?product=${productId}&quantity=${quantity}`)
  }

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite)
    toast({
      title: isFavorite ? "已取消收藏" : "已添加到收藏",
      description: product.name,
    })
  }

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1)
    }
  }

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1)
    }
  }

  return (
    <main className="pb-20">
      {/* Header */}
      <header className="p-4 border-b sticky top-0 bg-white z-10 flex items-center">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-medium flex-1 text-center">商品详情</h1>
        <Button variant="ghost" size="icon" onClick={() => router.push("/cart")}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-shopping-cart"
          >
            <circle cx="8" cy="21" r="1" />
            <circle cx="19" cy="21" r="1" />
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
          </svg>
        </Button>
      </header>

      {/* Product Images */}
      <div className="relative w-full h-80">
        <Image
          src={product.images[selectedImageIndex] || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover"
          priority
        />
        {product.badge && (
          <Badge className={`absolute top-4 left-4 ${product.badgeColor || "bg-orange-500"}`}>{product.badge}</Badge>
        )}
        <div className="absolute bottom-4 right-4 flex gap-2">
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full bg-white/80 backdrop-blur-sm"
            onClick={handleToggleFavorite}
          >
            <Heart className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
          <Button size="icon" variant="secondary" className="rounded-full bg-white/80 backdrop-blur-sm">
            <Share2 className="h-5 w-5" />
          </Button>
        </div>
        <div className="absolute bottom-4 left-4 flex gap-1.5">
          {product.images.map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full ${
                selectedImageIndex === index ? "bg-white" : "bg-white/50"
              } transition-all`}
              onClick={() => setSelectedImageIndex(index)}
            />
          ))}
        </div>
      </div>

      {/* Thumbnail Gallery */}
      <div className="flex gap-2 p-4 overflow-x-auto scrollbar-hide">
        {product.images.map((image, index) => (
          <button
            key={index}
            className={`relative w-16 h-16 flex-shrink-0 rounded-md overflow-hidden border-2 ${
              selectedImageIndex === index ? "border-orange-500" : "border-transparent"
            }`}
            onClick={() => setSelectedImageIndex(index)}
          >
            <Image
              src={image || "/placeholder.svg"}
              alt={`${product.name} ${index + 1}`}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold">{product.name}</h1>
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{product.description}</p>
          </div>
        </div>

        <div className="flex items-end mt-3">
          <div className="text-2xl font-bold text-red-500">¥{product.price}</div>
          {product.originalPrice > product.price && (
            <div className="text-sm text-muted-foreground line-through ml-2">¥{product.originalPrice}</div>
          )}
          {product.discount && <Badge className="ml-2 bg-red-500">{product.discount}</Badge>}
        </div>

        <div className="flex items-center mt-2">
          <div className="flex items-center">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="text-sm ml-1">{product.rating}</span>
          </div>
          <div className="text-sm text-muted-foreground ml-3">{product.reviewCount}条评价</div>
          <div className="text-sm text-muted-foreground ml-3">已售{product.sales}件</div>
        </div>

        <div className="flex flex-wrap gap-2 mt-3">
          {product.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-3">
            <Truck className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">免运费</span>
          </div>
          <div className="flex items-center gap-3">
            <Shield className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">7天无理由退换</span>
          </div>
        </div>
      </div>

      <Separator className="my-2" />

      {/* Quantity Selector */}
      <div className="p-4 flex items-center justify-between">
        <span className="text-sm font-medium">数量</span>
        <div className="flex items-center">
          <Button
            size="icon"
            variant="outline"
            className="h-8 w-8 rounded-l-md rounded-r-none"
            onClick={decrementQuantity}
            disabled={quantity <= 1}
          >
            <Minus className="h-4 w-4" />
          </Button>
          <div className="h-8 px-4 flex items-center justify-center border-y">{quantity}</div>
          <Button
            size="icon"
            variant="outline"
            className="h-8 w-8 rounded-r-md rounded-l-none"
            onClick={incrementQuantity}
            disabled={quantity >= product.stock}
          >
            <Plus className="h-4 w-4" />
          </Button>
          <span className="text-sm text-muted-foreground ml-3">库存 {product.stock} 件</span>
        </div>
      </div>

      <Separator className="my-2" />

      {/* Product Details */}
      <div className="p-4">
        <Tabs defaultValue="details">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="details">商品详情</TabsTrigger>
            <TabsTrigger value="specs">规格参数</TabsTrigger>
            <TabsTrigger value="reviews">用户评价</TabsTrigger>
          </TabsList>
          <TabsContent value="details" className="mt-4">
            <h3 className="text-sm font-medium mb-2">礼盒内容</h3>
            <div className="grid grid-cols-2 gap-2">
              {product.contents.map((item) => (
                <div key={item.name} className="flex items-center justify-between p-2 bg-muted/30 rounded-md">
                  <span className="text-sm">{item.name}</span>
                  <span className="text-sm text-muted-foreground">{item.quantity}</span>
                </div>
              ))}
            </div>

            <h3 className="text-sm font-medium mt-4 mb-2">商品介绍</h3>
            <p className="text-sm text-muted-foreground">{product.description}</p>

            <div className="mt-4 space-y-3">
              {product.images.map((image, index) => (
                <div key={index} className="relative w-full h-60 rounded-md overflow-hidden">
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${product.name} 详情 ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="specs" className="mt-4">
            <div className="space-y-2">
              {product.specifications.map((spec) => (
                <div key={spec.name} className="flex items-center justify-between p-3 bg-muted/30 rounded-md">
                  <span className="text-sm font-medium">{spec.name}</span>
                  <span className="text-sm text-muted-foreground">{spec.value}</span>
                </div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="reviews" className="mt-4">
            <ProductReviews productId={productId} rating={product.rating} reviewCount={product.reviewCount} />
          </TabsContent>
        </Tabs>
      </div>

      {/* Related Products */}
      <div className="p-4">
        <h3 className="text-lg font-medium mb-3">相关推荐</h3>
        <RelatedProducts currentProductId={productId} />
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-3 flex items-center gap-3 z-10">
        <Button variant="outline" size="icon" className="flex-shrink-0">
          <MessageCircle className="h-5 w-5" />
        </Button>
        <Button variant="outline" className="flex-1" onClick={handleAddToCart}>
          加入购物车
        </Button>
        <Button className="flex-1 bg-orange-500 hover:bg-orange-600" onClick={handleBuyNow}>
          立即购买
        </Button>
      </div>
    </main>
  )
}
