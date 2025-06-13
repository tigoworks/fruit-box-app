"use client"

import { useState } from "react"
import { ArrowLeft, Search } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"

// Mock order data
const orders = {
  all: [
    {
      id: "202306150001",
      date: "2023-06-15",
      status: "待发货",
      statusColor: "text-orange-500",
      items: [
        {
          name: "高端精选水果礼盒",
          price: 398,
          quantity: 1,
          image: "/images/premium-box.jpg",
        },
      ],
      total: 398,
    },
    {
      id: "202306120002",
      date: "2023-06-12",
      status: "已完成",
      statusColor: "text-green-500",
      items: [
        {
          name: "浆果鲜果礼盒",
          price: 258,
          quantity: 1,
          image: "/images/berries-box.jpg",
        },
        {
          name: "热带水果礼盒",
          price: 198,
          quantity: 1,
          image: "/images/tropical-box.jpg",
        },
      ],
      total: 456,
    },
    {
      id: "202306080003",
      date: "2023-06-08",
      status: "待付款",
      statusColor: "text-red-500",
      items: [
        {
          name: "精选苹果礼盒",
          price: 228,
          quantity: 1,
          image: "/images/apple-box.jpg",
        },
      ],
      total: 228,
    },
    {
      id: "202306050004",
      date: "2023-06-05",
      status: "待收货",
      statusColor: "text-blue-500",
      items: [
        {
          name: "综合水果礼盒",
          price: 268,
          quantity: 1,
          image: "/images/mixed-box.jpg",
        },
      ],
      total: 268,
    },
    {
      id: "202306010005",
      date: "2023-06-01",
      status: "已完成",
      statusColor: "text-green-500",
      items: [
        {
          name: "鲜橙柑橘礼盒",
          price: 168,
          quantity: 2,
          image: "/images/citrus-box.jpg",
        },
      ],
      total: 336,
    },
  ],
  pending: [
    {
      id: "202306080003",
      date: "2023-06-08",
      status: "待付款",
      statusColor: "text-red-500",
      items: [
        {
          name: "精选苹果礼盒",
          price: 228,
          quantity: 1,
          image: "/images/apple-box.jpg",
        },
      ],
      total: 228,
    },
  ],
  processing: [
    {
      id: "202306150001",
      date: "2023-06-15",
      status: "待发货",
      statusColor: "text-orange-500",
      items: [
        {
          name: "高端精选水果礼盒",
          price: 398,
          quantity: 1,
          image: "/images/premium-box.jpg",
        },
      ],
      total: 398,
    },
  ],
  shipped: [
    {
      id: "202306050004",
      date: "2023-06-05",
      status: "待收货",
      statusColor: "text-blue-500",
      items: [
        {
          name: "综合水果礼盒",
          price: 268,
          quantity: 1,
          image: "/images/mixed-box.jpg",
        },
      ],
      total: 268,
    },
  ],
  completed: [
    {
      id: "202306120002",
      date: "2023-06-12",
      status: "已完成",
      statusColor: "text-green-500",
      items: [
        {
          name: "浆果鲜果礼盒",
          price: 258,
          quantity: 1,
          image: "/images/berries-box.jpg",
        },
        {
          name: "热带水果礼盒",
          price: 198,
          quantity: 1,
          image: "/images/tropical-box.jpg",
        },
      ],
      total: 456,
    },
    {
      id: "202306010005",
      date: "2023-06-01",
      status: "已完成",
      statusColor: "text-green-500",
      items: [
        {
          name: "鲜橙柑橘礼盒",
          price: 168,
          quantity: 2,
          image: "/images/citrus-box.jpg",
        },
      ],
      total: 336,
    },
  ],
}

export default function OrdersPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()
  const initialStatus = searchParams.get("status") || "all"
  const [activeTab, setActiveTab] = useState(initialStatus)
  const [searchTerm, setSearchTerm] = useState("")

  const handleCancelOrder = (orderId: string) => {
    toast({
      title: "订单已取消",
      description: `订单号: ${orderId}`,
    })
  }

  const handlePayOrder = (orderId: string) => {
    router.push(`/checkout?order=${orderId}`)
  }

  const handleConfirmReceipt = (orderId: string) => {
    toast({
      title: "已确认收货",
      description: `订单号: ${orderId}`,
    })
  }

  const handleReviewOrder = (orderId: string) => {
    router.push(`/profile/orders/${orderId}/review`)
  }

  const handleBuyAgain = (orderId: string) => {
    toast({
      title: "已加入购物车",
      description: "商品已成功加入购物车",
    })
    router.push("/cart")
  }

  const filteredOrders = orders[activeTab as keyof typeof orders] || []

  return (
    <main className="pb-16">
      {/* Header */}
      <header className="p-4 border-b sticky top-0 bg-white z-10 flex items-center">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-medium flex-1 text-center">我的订单</h1>
      </header>

      {/* Search */}
      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="搜索订单号、商品名称"
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Order Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full grid grid-cols-5">
          <TabsTrigger value="all">全部</TabsTrigger>
          <TabsTrigger value="pending">待付款</TabsTrigger>
          <TabsTrigger value="processing">待发货</TabsTrigger>
          <TabsTrigger value="shipped">待收货</TabsTrigger>
          <TabsTrigger value="completed">已完成</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4 px-4">
          {filteredOrders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="relative w-24 h-24 mb-4">
                <Image src="/images/empty-orders.png" alt="暂无订单" fill />
              </div>
              <p className="text-muted-foreground mb-6">暂无相关订单</p>
              <Button onClick={() => router.push("/")}>去购物</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <div key={order.id} className="bg-muted/20 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">订单号: {order.id}</span>
                    <span className={`text-sm ${order.statusColor}`}>{order.status}</span>
                  </div>
                  <Link href={`/profile/orders/${order.id}`}>
                    <div className="space-y-2">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <div className="relative w-16 h-16 rounded-md overflow-hidden flex-shrink-0">
                            <Image
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm line-clamp-1">{item.name}</h4>
                            <div className="flex items-center justify-between mt-1">
                              <span className="text-xs">¥{item.price}</span>
                              <span className="text-xs text-muted-foreground">x{item.quantity}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Link>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t">
                    <span className="text-xs text-muted-foreground">{order.date}</span>
                    <span className="text-sm">
                      共{order.items.reduce((sum, item) => sum + item.quantity, 0)}件 合计:
                      <span className="font-medium ml-1">¥{order.total}</span>
                    </span>
                  </div>
                  <div className="flex justify-end gap-2 mt-3">
                    {order.status === "待付款" && (
                      <>
                        <Button variant="outline" size="sm" onClick={() => handleCancelOrder(order.id)}>
                          取消订单
                        </Button>
                        <Button size="sm" onClick={() => handlePayOrder(order.id)}>
                          去支付
                        </Button>
                      </>
                    )}
                    {order.status === "待发货" && (
                      <Button variant="outline" size="sm" onClick={() => handleCancelOrder(order.id)}>
                        取消订单
                      </Button>
                    )}
                    {order.status === "待收货" && (
                      <Button size="sm" onClick={() => handleConfirmReceipt(order.id)}>
                        确认收货
                      </Button>
                    )}
                    {order.status === "已完成" && (
                      <>
                        <Button variant="outline" size="sm" onClick={() => handleReviewOrder(order.id)}>
                          评价
                        </Button>
                        <Button size="sm" onClick={() => handleBuyAgain(order.id)}>
                          再次购买
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </main>
  )
}
