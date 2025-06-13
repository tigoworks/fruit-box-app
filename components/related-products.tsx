import Image from "next/image"
import Link from "next/link"

// Mock related products data - in a real app this would come from an API
const relatedProductsMap = {
  "premium-box": [
    {
      id: "berries-box",
      name: "浆果鲜果礼盒",
      price: 258,
      image: "/images/berries-box.jpg",
    },
    {
      id: "mixed-box",
      name: "综合水果礼盒",
      price: 268,
      image: "/images/mixed-box.jpg",
    },
  ],
  "berries-box": [
    {
      id: "premium-box",
      name: "高端精选水果礼盒",
      price: 398,
      image: "/images/premium-box.jpg",
    },
    {
      id: "tropical-box",
      name: "热带水果礼盒",
      price: 198,
      image: "/images/tropical-box.jpg",
    },
  ],
  "tropical-box": [
    {
      id: "citrus-box",
      name: "鲜橙柑橘礼盒",
      price: 168,
      image: "/images/citrus-box.jpg",
    },
    {
      id: "mixed-box",
      name: "综合水果礼盒",
      price: 268,
      image: "/images/mixed-box.jpg",
    },
  ],
  "citrus-box": [
    {
      id: "apple-box",
      name: "精选苹果礼盒",
      price: 228,
      image: "/images/apple-box.jpg",
    },
    {
      id: "tropical-box",
      name: "热带水果礼盒",
      price: 198,
      image: "/images/tropical-box.jpg",
    },
  ],
  "apple-box": [
    {
      id: "premium-box",
      name: "高端精选水果礼盒",
      price: 398,
      image: "/images/premium-box.jpg",
    },
    {
      id: "citrus-box",
      name: "鲜橙柑橘礼盒",
      price: 168,
      image: "/images/citrus-box.jpg",
    },
  ],
  "mixed-box": [
    {
      id: "tropical-box",
      name: "热带水果礼盒",
      price: 198,
      image: "/images/tropical-box.jpg",
    },
    {
      id: "berries-box",
      name: "浆果鲜果礼盒",
      price: 258,
      image: "/images/berries-box.jpg",
    },
  ],
}

interface RelatedProductsProps {
  currentProductId: string
}

export default function RelatedProducts({ currentProductId }: RelatedProductsProps) {
  const relatedProducts = relatedProductsMap[currentProductId as keyof typeof relatedProductsMap] || []

  return (
    <div className="grid grid-cols-2 gap-3">
      {relatedProducts.map((product) => (
        <Link href={`/product/${product.id}`} key={product.id} className="block">
          <div className="relative w-full h-32 rounded-md overflow-hidden mb-2">
            <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
          </div>
          <h4 className="text-sm font-medium line-clamp-1">{product.name}</h4>
          <p className="text-sm text-red-500">¥{product.price}</p>
        </Link>
      ))}
    </div>
  )
}
