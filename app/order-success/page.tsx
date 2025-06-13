"use client"

import { CheckCircle, ArrowRight } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export default function OrderSuccessPage() {
  const router = useRouter()
  const orderNumber = "2023061512345" // In a real app, this would come from the order creation process

  return (
    <main className="p-4 flex flex-col min-h-screen">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="mb-6">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
        </div>
        <h1 className="text-2xl font-bold mb-2">订单提交成功</h1>
        <p className="text-muted-foreground mb-6">感谢您的购买！</p>
        <div className="w-full max-w-md bg-muted/20 rounded-lg p-4 mb-6">
          <div className="flex justify-between mb-2">
            <span className="text-muted-foreground">订单编号</span>
            <span className="font-medium">{orderNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">支付方式</span>
            <span className="font-medium">微信支付</span>
          </div>
        </div>

        <div className="w-full max-w-md bg-muted/20 rounded-lg p-4 mb-6">
          <h2 className="font-medium mb-3">订单商品</h2>
          <div className="space-y-3">
            {[
              {
                name: "高端精选水果礼盒",
                price: 398,
                quantity: 1,
                image: "/images/premium-box.jpg",
              },
              {
                name: "浆果鲜果礼盒",
                price: 258,
                quantity: 1,
                image: "/images/berries-box.jpg",
              },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-md overflow-hidden flex-shrink-0">
                  <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm line-clamp-1">{item.name}</h3>
                  <div className="flex items-center justify-between mt-1">
                    <div className="text-sm">¥{item.price}</div>
                    <div className="text-xs text-muted-foreground">x{item.quantity}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Separator className="my-3" />
          <div className="flex justify-between">
            <span>合计</span>
            <span className="font-bold">¥656</span>
          </div>
        </div>

        <div className="w-full max-w-md flex flex-col gap-3">
          <Button className="w-full" onClick={() => router.push("/")}>
            返回首页
          </Button>
          <Button variant="outline" className="w-full" onClick={() => router.push("/profile/orders")}>
            查看订单
            <ArrowRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </div>
    </main>
  )
}
