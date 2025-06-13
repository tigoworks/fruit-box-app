"use client"

import { useState } from "react"
import { ArrowLeft, Star, Upload, X } from "lucide-react"
import Image from "next/image"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"

// Mock order data for review
const orderItems = {
  "202306120002": [
    {
      id: 1,
      name: "浆果鲜果礼盒",
      image: "/images/berries-box.jpg",
    },
    {
      id: 2,
      name: "热带水果礼盒",
      image: "/images/tropical-box.jpg",
    },
  ],
  "202306010005": [
    {
      id: 3,
      name: "鲜橙柑橘礼盒",
      image: "/images/citrus-box.jpg",
    },
  ],
}

export default function OrderReviewPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const orderId = params.id as string
  const items = orderItems[orderId as keyof typeof orderItems]

  const [reviews, setReviews] = useState(
    items?.map((item) => ({
      itemId: item.id,
      rating: 5,
      content: "",
      images: [] as string[],
    })) || [],
  )

  if (!items) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-2xl font-bold mb-4">订单不存在</h1>
        <Button onClick={() => router.push("/profile/orders")}>返回订单列表</Button>
      </div>
    )
  }

  const handleRatingChange = (itemId: number, rating: number) => {
    setReviews(reviews.map((review) => (review.itemId === itemId ? { ...review, rating } : review)))
  }

  const handleContentChange = (itemId: number, content: string) => {
    setReviews(reviews.map((review) => (review.itemId === itemId ? { ...review, content } : review)))
  }

  const handleAddImage = (itemId: number) => {
    // In a real app, this would open a file picker
    const mockImage = `/images/review-${Math.floor(Math.random() * 3) + 1}.jpg`
    setReviews(
      reviews.map((review) =>
        review.itemId === itemId ? { ...review, images: [...review.images, mockImage] } : review,
      ),
    )
  }

  const handleRemoveImage = (itemId: number, index: number) => {
    setReviews(
      reviews.map((review) =>
        review.itemId === itemId ? { ...review, images: review.images.filter((_, i) => i !== index) } : review,
      ),
    )
  }

  const handleSubmit = () => {
    // Check if all reviews have content
    const hasEmptyContent = reviews.some((review) => !review.content.trim())
    if (hasEmptyContent) {
      toast({
        title: "评价内容不能为空",
        description: "请填写所有商品的评价内容",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "评价提交成功",
      description: "感谢您的评价",
    })
    router.push("/profile/orders")
  }

  return (
    <main className="pb-20">
      {/* Header */}
      <header className="p-4 border-b sticky top-0 bg-white z-10 flex items-center">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-medium flex-1 text-center">评价商品</h1>
      </header>

      <div className="p-4">
        <div className="space-y-6">
          {items.map((item, index) => {
            const review = reviews.find((r) => r.itemId === item.id)
            if (!review) return null

            return (
              <div key={item.id} className="space-y-4">
                {/* Product Info */}
                <div className="flex items-center gap-3">
                  <div className="relative w-16 h-16 rounded-md overflow-hidden flex-shrink-0">
                    <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm line-clamp-1">{item.name}</h4>
                  </div>
                </div>

                {/* Rating */}
                <div>
                  <h5 className="text-sm font-medium mb-2">商品评分</h5>
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => handleRatingChange(item.id, star)}
                        className="focus:outline-none"
                      >
                        <Star
                          className={`h-8 w-8 ${
                            star <= review.rating ? "fill-amber-400 text-amber-400" : "text-gray-300"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Review Content */}
                <div>
                  <h5 className="text-sm font-medium mb-2">评价内容</h5>
                  <Textarea
                    placeholder="请分享您对商品的使用体验和感受..."
                    value={review.content}
                    onChange={(e) => handleContentChange(item.id, e.target.value)}
                    className="min-h-[100px]"
                  />
                </div>

                {/* Review Images */}
                <div>
                  <h5 className="text-sm font-medium mb-2">上传图片</h5>
                  <div className="flex flex-wrap gap-2">
                    {review.images.map((image, imageIndex) => (
                      <div key={imageIndex} className="relative w-20 h-20 rounded-md overflow-hidden">
                        <Image src={image || "/placeholder.svg"} alt="Review" fill className="object-cover" />
                        <button
                          className="absolute top-1 right-1 bg-black/50 rounded-full p-1"
                          onClick={() => handleRemoveImage(item.id, imageIndex)}
                        >
                          <X className="h-3 w-3 text-white" />
                        </button>
                      </div>
                    ))}
                    {review.images.length < 5 && (
                      <button
                        className="w-20 h-20 border-2 border-dashed border-gray-300 rounded-md flex flex-col items-center justify-center"
                        onClick={() => handleAddImage(item.id)}
                      >
                        <Upload className="h-5 w-5 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground mt-1">上传图片</span>
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">最多上传5张图片</p>
                </div>

                {index < items.length - 1 && <div className="border-b my-6"></div>}
              </div>
            )
          })}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-3 flex items-center justify-end z-10">
        <Button onClick={handleSubmit}>提交评价</Button>
      </div>
    </main>
  )
}
