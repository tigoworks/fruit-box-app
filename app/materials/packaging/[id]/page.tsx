"use client"

import { useState } from "react"
import { ArrowLeft, Heart, Download, Share2, MessageSquare } from "lucide-react"
import Image from "next/image"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"

// Mock data for packaging materials
const packagingMaterials = {
  "1": {
    id: "1",
    name: "高档水果礼盒设计",
    description:
      "这是一款高档水果礼盒设计，适合商务送礼场合。采用优质环保材料，内部设有防震缓冲层，确保水果安全运输。盒盖采用磁吸设计，开合方便。可根据需求定制企业LOGO。",
    images: [
      "/images/packaging-1.jpg",
      "/images/packaging-1-detail-1.jpg",
      "/images/packaging-1-detail-2.jpg",
      "/images/packaging-1-detail-3.jpg",
    ],
    specifications: [
      { name: "尺寸", value: "30cm × 20cm × 10cm" },
      { name: "材质", value: "环保硬纸板 + 内衬海绵" },
      { name: "颜色", value: "黑色/金色/红色可选" },
      { name: "适用场景", value: "商务送礼、节日庆典" },
      { name: "定制选项", value: "可定制LOGO、颜色、内托形状" },
    ],
    favorites: 450,
    downloads: 320,
    views: 1280,
    date: "2023-05-12",
    tags: ["高档", "商务", "定制"],
    designer: {
      name: "张设计",
      avatar: "/images/avatar-designer.jpg",
      description: "资深包装设计师，专注水果礼盒设计10年",
    },
    relatedMaterials: [
      {
        id: "2",
        name: "简约风水果礼盒",
        image: "/images/packaging-2.jpg",
        type: "包装",
      },
      {
        id: "3",
        name: "节日特别款礼盒",
        image: "/images/packaging-3.jpg",
        type: "包装",
      },
    ],
  },
  "2": {
    id: "2",
    name: "简约风水果礼盒",
    description:
      "这是一款简约风格的水果礼盒设计，清新自然，适合日常送礼。采用环保材料，简洁大方，突出水果的自然美感。盒内设计合理，可根据不同水果调整隔板位置。",
    images: [
      "/images/packaging-2.jpg",
      "/images/packaging-2-detail-1.jpg",
      "/images/packaging-2-detail-2.jpg",
      "/images/packaging-2-detail-3.jpg",
    ],
    specifications: [
      { name: "尺寸", value: "25cm × 18cm × 8cm" },
      { name: "材质", value: "环保牛皮纸 + 内衬纸浆模塑" },
      { name: "颜色", value: "原木色/白色可选" },
      { name: "适用场景", value: "日常送礼、家庭分享" },
      { name: "定制选项", value: "可定制内托形状、贺卡" },
    ],
    favorites: 380,
    downloads: 280,
    views: 1050,
    date: "2023-05-15",
    tags: ["简约", "环保", "日常"],
    designer: {
      name: "李设计",
      avatar: "/images/avatar-designer-2.jpg",
      description: "环保包装设计专家，注重实用与美观的结合",
    },
    relatedMaterials: [
      {
        id: "1",
        name: "高档水果礼盒设计",
        image: "/images/packaging-1.jpg",
        type: "包装",
      },
      {
        id: "4",
        name: "环保材质礼盒",
        image: "/images/packaging-4.jpg",
        type: "包装",
      },
    ],
  },
}

export default function PackagingDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)

  const id = params.id as string
  const material = packagingMaterials[id]

  if (!material) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-2xl font-bold mb-4">素材不存在</h1>
        <Button onClick={() => router.push("/materials")}>返回素材库</Button>
      </div>
    )
  }

  const handleFavorite = () => {
    setIsFavorite(!isFavorite)
    toast({
      title: isFavorite ? "已取消收藏" : "已添加到收藏",
      description: material.name,
    })
  }

  const handleDownload = () => {
    toast({
      title: "下载成功",
      description: `${material.name}已成功下载`,
    })
  }

  const handleShare = () => {
    toast({
      title: "分享成功",
      description: `${material.name}的链接已复制到剪贴板`,
    })
  }

  return (
    <main className="pb-20">
      {/* Header */}
      <header className="p-4 border-b sticky top-0 bg-white z-10 flex items-center">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-medium flex-1 text-center">素材详情</h1>
      </header>

      {/* Material Images */}
      <div className="relative w-full h-80">
        <Image
          src={material.images[selectedImageIndex] || "/placeholder.svg"}
          alt={material.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute bottom-4 right-4 flex gap-2">
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full bg-white/80 backdrop-blur-sm"
            onClick={handleFavorite}
          >
            <Heart className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full bg-white/80 backdrop-blur-sm"
            onClick={handleDownload}
          >
            <Download className="h-5 w-5" />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full bg-white/80 backdrop-blur-sm"
            onClick={handleShare}
          >
            <Share2 className="h-5 w-5" />
          </Button>
        </div>
        <div className="absolute bottom-4 left-4 flex gap-1.5">
          {material.images.map((_, index) => (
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
        {material.images.map((image, index) => (
          <button
            key={index}
            className={`relative w-16 h-16 flex-shrink-0 rounded-md overflow-hidden border-2 ${
              selectedImageIndex === index ? "border-orange-500" : "border-transparent"
            }`}
            onClick={() => setSelectedImageIndex(index)}
          >
            <Image
              src={image || "/placeholder.svg"}
              alt={`${material.name} ${index + 1}`}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {/* Material Info */}
      <div className="p-4">
        <h1 className="text-xl font-bold">{material.name}</h1>
        <div className="flex flex-wrap gap-2 mt-2">
          {material.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center">
            <Heart className="h-4 w-4 text-muted-foreground mr-1" />
            <span className="text-sm text-muted-foreground">{material.favorites}</span>
          </div>
          <div className="flex items-center">
            <Download className="h-4 w-4 text-muted-foreground mr-1" />
            <span className="text-sm text-muted-foreground">{material.downloads}</span>
          </div>
          <div className="flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-muted-foreground mr-1"
            >
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <span className="text-sm text-muted-foreground">{material.views}</span>
          </div>
          <div className="text-sm text-muted-foreground">{material.date}</div>
        </div>
      </div>

      <Separator className="my-2" />

      {/* Material Details */}
      <div className="p-4">
        <Tabs defaultValue="details">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="details">详情介绍</TabsTrigger>
            <TabsTrigger value="specs">规格参数</TabsTrigger>
            <TabsTrigger value="designer">设计师</TabsTrigger>
          </TabsList>
          <TabsContent value="details" className="mt-4">
            <p className="text-sm text-muted-foreground">{material.description}</p>

            <div className="mt-4 space-y-3">
              {material.images.map((image, index) => (
                <div key={index} className="relative w-full h-60 rounded-md overflow-hidden">
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${material.name} 详情 ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="specs" className="mt-4">
            <div className="space-y-2">
              {material.specifications.map((spec) => (
                <div key={spec.name} className="flex items-center justify-between p-3 bg-muted/30 rounded-md">
                  <span className="text-sm font-medium">{spec.name}</span>
                  <span className="text-sm text-muted-foreground">{spec.value}</span>
                </div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="designer" className="mt-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative h-16 w-16 rounded-full overflow-hidden">
                <Image
                  src={material.designer.avatar || "/placeholder.svg"}
                  alt={material.designer.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-medium">{material.designer.name}</h3>
                <p className="text-sm text-muted-foreground">{material.designer.description}</p>
              </div>
            </div>
            <Button className="w-full">查看设计师作品集</Button>
          </TabsContent>
        </Tabs>
      </div>

      {/* Related Materials */}
      <div className="p-4">
        <h3 className="text-lg font-medium mb-3">相关素材</h3>
        <div className="grid grid-cols-2 gap-3">
          {material.relatedMaterials.map((item) => (
            <div
              key={item.id}
              className="block"
              onClick={() => {
                router.push(`/materials/packaging/${item.id}`)
              }}
            >
              <div className="relative w-full h-32 rounded-md overflow-hidden mb-2">
                <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
              </div>
              <h4 className="text-sm font-medium line-clamp-1">{item.name}</h4>
              <p className="text-xs text-muted-foreground">{item.type}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-3 flex items-center gap-3 z-10">
        <Button variant="outline" size="icon" className="flex-shrink-0">
          <MessageSquare className="h-5 w-5" />
        </Button>
        <Button variant="outline" className="flex-1" onClick={handleFavorite}>
          {isFavorite ? "已收藏" : "收藏"}
        </Button>
        <Button className="flex-1 bg-orange-500 hover:bg-orange-600" onClick={handleDownload}>
          立即下载
        </Button>
      </div>
    </main>
  )
}
