import { Star } from "lucide-react"
import Image from "next/image"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

// Mock review data - in a real app this would come from an API
const mockReviews = {
  "premium-box": [
    {
      id: 1,
      user: {
        name: "李先生",
        avatar: "/images/avatar-1.jpg",
      },
      rating: 5,
      date: "2023-06-10",
      content: "水果非常新鲜，包装精美，送人很有面子。快递也很及时，收到时水果都很完好，没有碰伤。",
      images: ["/images/review-1.jpg", "/images/review-2.jpg"],
    },
    {
      id: 2,
      user: {
        name: "王女士",
        avatar: "/images/avatar-2.jpg",
      },
      rating: 4,
      date: "2023-06-08",
      content: "整体不错，水果品质很好，就是价格稍贵。包装很精致，送礼很合适。",
      images: [],
    },
    {
      id: 3,
      user: {
        name: "张先生",
        avatar: "/images/avatar-3.jpg",
      },
      rating: 5,
      date: "2023-06-05",
      content: "第二次购买了，水果一如既往的好，客户收到非常满意，以后还会继续支持。",
      images: ["/images/review-3.jpg"],
    },
  ],
  "berries-box": [
    {
      id: 1,
      user: {
        name: "陈女士",
        avatar: "/images/avatar-4.jpg",
      },
      rating: 5,
      date: "2023-06-09",
      content: "浆果非常新鲜，特别是蓝莓，个大饱满，味道很甜。包装也很精美，很适合送礼。",
      images: ["/images/review-4.jpg"],
    },
    {
      id: 2,
      user: {
        name: "赵先生",
        avatar: "/images/avatar-5.jpg",
      },
      rating: 4,
      date: "2023-06-07",
      content: "草莓很甜，其他浆果也不错。就是价格有点贵，希望能有优惠活动。",
      images: [],
    },
  ],
  "tropical-box": [
    {
      id: 1,
      user: {
        name: "林女士",
        avatar: "/images/avatar-6.jpg",
      },
      rating: 5,
      date: "2023-06-08",
      content: "热带水果很新鲜，芒果特别甜，火龙果也很好吃。包装精美，很适合夏季送礼。",
      images: ["/images/review-5.jpg"],
    },
  ],
  "citrus-box": [
    {
      id: 1,
      user: {
        name: "黄先生",
        avatar: "/images/avatar-7.jpg",
      },
      rating: 4,
      date: "2023-06-07",
      content: "柑橘类水果很新鲜，酸甜可口，很适合冬季食用。包装也很精美。",
      images: [],
    },
  ],
  "apple-box": [
    {
      id: 1,
      user: {
        name: "刘女士",
        avatar: "/images/avatar-8.jpg",
      },
      rating: 5,
      date: "2023-06-06",
      content: "苹果很脆很甜，品种丰富，包装精美，很适合送礼。",
      images: ["/images/review-6.jpg"],
    },
  ],
  "mixed-box": [
    {
      id: 1,
      user: {
        name: "孙先生",
        avatar: "/images/avatar-9.jpg",
      },
      rating: 5,
      date: "2023-06-05",
      content: "水果种类丰富，都很新鲜，包装精美，很适合家庭分享。",
      images: [],
    },
  ],
}

interface ProductReviewsProps {
  productId: string
  rating: number
  reviewCount: number
}

export default function ProductReviews({ productId, rating, reviewCount }: ProductReviewsProps) {
  const reviews = mockReviews[productId as keyof typeof mockReviews] || []

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <div className="text-2xl font-bold mr-2">{rating}</div>
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`h-4 w-4 ${star <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-gray-300"}`}
              />
            ))}
          </div>
        </div>
        <div className="text-sm text-muted-foreground">{reviewCount}条评价</div>
      </div>

      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="border-b pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Avatar className="h-8 w-8 mr-2">
                  <AvatarImage src={review.user.avatar || "/placeholder.svg"} alt={review.user.name} />
                  <AvatarFallback>{review.user.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="text-sm font-medium">{review.user.name}</div>
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-3 w-3 ${
                          star <= review.rating ? "fill-amber-400 text-amber-400" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="text-xs text-muted-foreground">{review.date}</div>
            </div>
            <p className="text-sm mt-2">{review.content}</p>
            {review.images.length > 0 && (
              <div className="flex gap-2 mt-2 overflow-x-auto">
                {review.images.map((image, index) => (
                  <div key={index} className="relative w-16 h-16 flex-shrink-0 rounded-md overflow-hidden">
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`评价图片 ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {reviews.length > 0 && (
        <Button variant="outline" className="w-full mt-4">
          查看全部评价
        </Button>
      )}

      {reviews.length === 0 && <div className="text-center py-8 text-muted-foreground">暂无评价</div>}
    </div>
  )
}
