"use client"

import { ArrowLeft, ChevronRight, Truck, Phone, MessageSquare } from "lucide-react"
import Image from "next/image"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"

// Mock order data
const orderDetails = {
  "202306150001": {
    id: "202306150001",
    date: "2023-06-15 14:30:25",
    status: "待发货",
    statusColor: "text-orange-500",
    statusDescription: "商家正在处理您的订单，预计将于24小时内发货",
    paymentMethod: "微信支付",
    paymentTime: "2023-06-15 14:32:18",
    address: {
      name: "张三",
      phone: "138****0000",
      address: "北京市朝阳区建国路88号",
    },
    logistics: {
      company: "顺丰速运",
      trackingNumber: "",
      status: "等待揽收",
      updates: [],
    },
    items: [
      {
        name: "高端精选水果礼盒",
        price: 398,
        quantity: 1,
        image: "/images/premium-box.jpg",
      },
    ],
    subtotal: 398,
    shipping: 0,
    discount: 0,
    total: 398,
  },
  "202306120002": {
    id: "202306120002",
    date: "2023-06-12 10:15:36",
    status: "已完成",
    statusColor: "text-green-500",
    statusDescription: "订单已完成，感谢您的购买",
    paymentMethod: "支付宝",
    paymentTime: "2023-06-12 10:17:42",
    address: {
      name: "张三",
      phone: "138****0000",
      address: "北京市朝阳区建国路88号",
    },
    logistics: {
      company: "顺丰速运",
      trackingNumber: "SF1234567890",
      status: "已签收",
      updates: [
        {
          time: "2023-06-14 15:30:00",
          description: "已签收，签收人：本人",
        },
        {
          time: "2023-06-14 09:45:00",
          description: "北京市朝阳区建国路派送中，派送员：李师傅，电话：138****1234",
        },
        {
          time: "2023-06-13 20:30:00",
          description: "到达北京市朝阳区建国路营业点",
        },
        {
          time: "2023-06-13 08:15:00",
          description: "已从上海发出，预计明天送达",
        },
        {
          time: "2023-06-12 16:40:00",
          description: "上海仓库已揽收",
        },
      ],
    },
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
    subtotal: 456,
    shipping: 0,
    discount: 0,
    total: 456,
  },
  "202306080003": {
    id: "202306080003",
    date: "2023-06-08 16:45:12",
    status: "待付款",
    statusColor: "text-red-500",
    statusDescription: "请在24小时内完成支付，否则订单将自动取消",
    paymentMethod: "未支付",
    paymentTime: "",
    address: {
      name: "张三",
      phone: "138****0000",
      address: "北京市朝阳区建国路88号",
    },
    logistics: {
      company: "",
      trackingNumber: "",
      status: "",
      updates: [],
    },
    items: [
      {
        name: "精选苹果礼盒",
        price: 228,
        quantity: 1,
        image: "/images/apple-box.jpg",
      },
    ],
    subtotal: 228,
    shipping: 0,
    discount: 0,
    total: 228,
  },
  "202306050004": {
    id: "202306050004",
    date: "2023-06-05 09:20:45",
    status: "待收货",
    statusColor: "text-blue-500",
    statusDescription: "商品已发出，请注意查收",
    paymentMethod: "微信支付",
    paymentTime: "2023-06-05 09:22:30",
    address: {
      name: "张三",
      phone: "138****0000",
      address: "北京市朝阳区建国路88号",
    },
    logistics: {
      company: "顺丰速运",
      trackingNumber: "SF9876543210",
      status: "运输中",
      updates: [
        {
          time: "2023-06-06 08:15:00",
          description: "已从上海发出，预计明天送达",
        },
        {
          time: "2023-06-05 16:40:00",
          description: "上海仓库已揽收",
        },
      ],
    },
    items: [
      {
        name: "综合水果礼盒",
        price: 268,
        quantity: 1,
        image: "/images/mixed-box.jpg",
      },
    ],
    subtotal: 268,
    shipping: 0,
    discount: 0,
    total: 268,
  },
}

export default function OrderDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const orderId = params.id as string
  const order = orderDetails[orderId as keyof typeof orderDetails]

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-2xl font-bold mb-4">订单不存在</h1>
        <Button onClick={() => router.push("/profile/orders")}>返回订单列表</Button>
      </div>
    )
  }

  const handleCancelOrder = () => {
    toast({
      title: "订单已取消",
      description: `订单号: ${order.id}`,
    })
    router.push("/profile/orders")
  }

  const handlePayOrder = () => {
    router.push(`/checkout?order=${order.id}`)
  }

  const handleConfirmReceipt = () => {
    toast({
      title: "已确认收货",
      description: `订单号: ${order.id}`,
    })
    router.push("/profile/orders")
  }

  const handleReviewOrder = () => {
    router.push(`/profile/orders/${order.id}/review`)
  }

  const handleBuyAgain = () => {
    toast({
      title: "已加入购物车",
      description: "商品已成功加入购物车",
    })
    router.push("/cart")
  }

  const handleContactSeller = () => {
    toast({
      title: "联系商家",
      description: "正在连接客服...",
    })
  }

  return (
    <main className="pb-20">
      {/* Header */}
      <header className="p-4 border-b sticky top-0 bg-white z-10 flex items-center">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-medium flex-1 text-center">订单详情</h1>
      </header>

      {/* Order Status */}
      <div className="bg-orange-50 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className={`text-lg font-medium ${order.statusColor}`}>{order.status}</h2>
            <p className="text-sm text-muted-foreground mt-1">{order.statusDescription}</p>
          </div>
          {order.status === "待收货" && (
            <div className="relative h-16 w-16">
              <Image src="/images/delivery-truck.png" alt="配送中" fill />
            </div>
          )}
          {order.status === "已完成" && (
            <div className="relative h-16 w-16">
              <Image src="/images/order-completed.png" alt="已完成" fill />
            </div>
          )}
          {order.status === "待付款" && (
            <div className="relative h-16 w-16">
              <Image src="/images/waiting-payment.png" alt="待付款" fill />
            </div>
          )}
          {order.status === "待发货" && (
            <div className="relative h-16 w-16">
              <Image src="/images/processing-order.png" alt="处理中" fill />
            </div>
          )}
        </div>
      </div>

      {/* Logistics Info */}
      {(order.status === "待收货" || order.status === "已完成") && (
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Truck className="h-5 w-5 text-muted-foreground mr-2" />
              <div>
                <div className="flex items-center">
                  <span className="font-medium">{order.logistics.company}</span>
                  <span className="text-sm text-muted-foreground ml-2">{order.logistics.trackingNumber}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {order.logistics.updates.length > 0 ? order.logistics.updates[0].description : "暂无物流信息"}
                </p>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="flex items-center" onClick={() => {}}>
              <span>查看物流</span>
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      )}

      {/* Shipping Address */}
      <div className="p-4 border-b">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-medium">收货地址</h3>
        </div>
        <div>
          <div className="flex items-center">
            <span className="font-medium">{order.address.name}</span>
            <span className="ml-2">{order.address.phone}</span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">{order.address.address}</p>
        </div>
      </div>

      {/* Order Items */}
      <div className="p-4 border-b">
        <h3 className="font-medium mb-3">商品信息</h3>
        <div className="space-y-3">
          {order.items.map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="relative w-16 h-16 rounded-md overflow-hidden flex-shrink-0">
                <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm line-clamp-1">{item.name}</h4>
                <div className="flex items-center justify-between mt-1">
                  <div className="text-sm">¥{item.price}</div>
                  <div className="text-sm text-muted-foreground">x{item.quantity}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Order Summary */}
      <div className="p-4 border-b">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">商品金额</span>
            <span className="text-sm">¥{order.subtotal}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">运费</span>
            <span className="text-sm">{order.shipping === 0 ? "免运费" : `¥${order.shipping}`}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">优惠</span>
              <span className="text-sm text-red-500">-¥{order.discount}</span>
            </div>
          )}
          <Separator className="my-2" />
          <div className="flex items-center justify-between">
            <span className="font-medium">实付款</span>
            <span className="text-lg font-bold text-red-500">¥{order.total}</span>
          </div>
        </div>
      </div>

      {/* Order Info */}
      <div className="p-4">
        <h3 className="font-medium mb-3">订单信息</h3>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">订单编号</span>
            <span>{order.id}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">创建时间</span>
            <span>{order.date}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">支付方式</span>
            <span>{order.paymentMethod}</span>
          </div>
          {order.paymentTime && (
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">支付时间</span>
              <span>{order.paymentTime}</span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-3 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="icon" onClick={handleContactSeller}>
            <MessageSquare className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => {}}>
            <Phone className="h-5 w-5" />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          {order.status === "待付款" && (
            <>
              <Button variant="outline" onClick={handleCancelOrder}>
                取消订单
              </Button>
              <Button onClick={handlePayOrder}>去支付</Button>
            </>
          )}
          {order.status === "待发货" && (
            <Button variant="outline" onClick={handleCancelOrder}>
              取消订单
            </Button>
          )}
          {order.status === "待收货" && <Button onClick={handleConfirmReceipt}>确认收货</Button>}
          {order.status === "已完成" && (
            <>
              <Button variant="outline" onClick={handleReviewOrder}>
                评价
              </Button>
              <Button onClick={handleBuyAgain}>再次购买</Button>
            </>
          )}
        </div>
      </div>
    </main>
  )
}
