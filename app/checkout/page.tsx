"use client"

import { useState } from "react"
import { ArrowLeft, ChevronRight, MapPin, CreditCard, Truck, Gift, MessageSquare } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

// Mock data - in a real app this would come from an API or state management
const cartItems = [
  {
    id: "premium-box",
    name: "高端精选水果礼盒",
    price: 398,
    quantity: 1,
    image: "/images/premium-box.jpg",
  },
  {
    id: "berries-box",
    name: "浆果鲜果礼盒",
    price: 258,
    quantity: 1,
    image: "/images/berries-box.jpg",
  },
]

const addresses = [
  {
    id: "addr1",
    name: "张三",
    phone: "13800138000",
    address: "北京市朝阳区建国路88号",
    isDefault: true,
  },
  {
    id: "addr2",
    name: "李四",
    phone: "13900139000",
    address: "上海市浦东新区陆家嘴金融中心",
    isDefault: false,
  },
]

export default function CheckoutPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [selectedAddress, setSelectedAddress] = useState(addresses[0])
  const [paymentMethod, setPaymentMethod] = useState("wechat")
  const [deliveryTime, setDeliveryTime] = useState("anytime")
  const [couponCode, setCouponCode] = useState("")
  const [message, setMessage] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = 0 // Free shipping
  const discount = couponCode === "FRUIT10" ? Math.round(subtotal * 0.1) : 0
  const total = subtotal + shipping - discount

  const handleSubmitOrder = () => {
    if (!selectedAddress) {
      toast({
        title: "请选择收货地址",
        description: "您需要添加或选择一个收货地址",
        variant: "destructive",
      })
      return
    }

    setIsProcessing(true)
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false)
      toast({
        title: "订单提交成功",
        description: "您的订单已成功提交，订单号：2023061512345",
      })
      router.push("/order-success")
    }, 1500)
  }

  const handleApplyCoupon = () => {
    if (couponCode === "FRUIT10") {
      toast({
        title: "优惠券应用成功",
        description: "已应用9折优惠",
      })
    } else {
      toast({
        title: "无效的优惠券",
        description: "请检查优惠券代码是否正确",
        variant: "destructive",
      })
    }
  }

  return (
    <main className="pb-24">
      {/* Header */}
      <header className="p-4 border-b sticky top-0 bg-white z-10 flex items-center">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-medium flex-1 text-center">确认订单</h1>
      </header>

      {/* Address Section */}
      <section className="p-4 bg-muted/20">
        <Dialog>
          <DialogTrigger asChild>
            <div className="flex items-center justify-between cursor-pointer">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="flex items-center">
                    <span className="font-medium">{selectedAddress.name}</span>
                    <span className="ml-2">{selectedAddress.phone}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{selectedAddress.address}</p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>选择收货地址</DialogTitle>
              <DialogDescription>请选择您的收货地址</DialogDescription>
            </DialogHeader>
            <div className="space-y-3 my-4">
              {addresses.map((address) => (
                <div
                  key={address.id}
                  className={`p-3 rounded-md cursor-pointer ${
                    selectedAddress.id === address.id ? "bg-orange-50 border border-orange-200" : "bg-muted/30"
                  }`}
                  onClick={() => setSelectedAddress(address)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="font-medium">{address.name}</span>
                      <span className="ml-2">{address.phone}</span>
                    </div>
                    {address.isDefault && (
                      <span className="text-xs px-2 py-0.5 bg-orange-100 text-orange-700 rounded-full">默认</span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{address.address}</p>
                </div>
              ))}
            </div>
            <Button className="w-full">添加新地址</Button>
            <DialogFooter>
              <Button onClick={() => {}} className="w-full">
                确认
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </section>

      {/* Order Items */}
      <section className="p-4">
        <h2 className="text-lg font-medium mb-3">商品信息</h2>
        <div className="space-y-3">
          {cartItems.map((item) => (
            <div key={item.id} className="flex items-center gap-3">
              <div className="relative w-16 h-16 rounded-md overflow-hidden flex-shrink-0">
                <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-sm line-clamp-1">{item.name}</h3>
                <div className="flex items-center justify-between mt-1">
                  <div className="text-sm text-red-500">¥{item.price}</div>
                  <div className="text-sm text-muted-foreground">x{item.quantity}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Separator />

      {/* Delivery Options */}
      <section className="p-4">
        <h2 className="text-lg font-medium mb-3">配送方式</h2>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Truck className="h-5 w-5 text-muted-foreground mr-2" />
            <span>快递配送</span>
          </div>
          <span className="text-sm text-muted-foreground">免运费</span>
        </div>

        <div className="mt-4">
          <h3 className="text-sm font-medium mb-2">配送时间</h3>
          <RadioGroup value={deliveryTime} onValueChange={setDeliveryTime} className="space-y-2">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="anytime" id="anytime" />
              <Label htmlFor="anytime">不限送货时间</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="workday" id="workday" />
              <Label htmlFor="workday">工作日送货</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="weekend" id="weekend" />
              <Label htmlFor="weekend">双休日/节假日送货</Label>
            </div>
          </RadioGroup>
        </div>
      </section>

      <Separator />

      {/* Payment Method */}
      <section className="p-4">
        <h2 className="text-lg font-medium mb-3">支付方式</h2>
        <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-2">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="wechat" id="wechat" />
            <Label htmlFor="wechat" className="flex items-center">
              <Image src="/images/wechat-pay.png" alt="微信支付" width={24} height={24} className="mr-2" />
              微信支付
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="alipay" id="alipay" />
            <Label htmlFor="alipay" className="flex items-center">
              <Image src="/images/alipay.png" alt="支付宝" width={24} height={24} className="mr-2" />
              支付宝
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="card" id="card" />
            <Label htmlFor="card" className="flex items-center">
              <CreditCard className="h-5 w-5 mr-2" />
              银行卡支付
            </Label>
          </div>
        </RadioGroup>
      </section>

      <Separator />

      {/* Coupon & Message */}
      <section className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Gift className="h-5 w-5 text-muted-foreground mr-2" />
            <span>优惠券</span>
          </div>
          <div className="flex items-center">
            <Input
              placeholder="请输入优惠券代码"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              className="flex-1 mr-2"
            />
            <Button variant="outline" size="sm" onClick={handleApplyCoupon}>
              使用
            </Button>
          </div>
        </div>
        
        <div>
          <div className="flex items-center mb-2">
            <MessageSquare className="h-5 w-5 text-muted-foreground mr-2" />
            <span>买家留言</span>
          </div>
          <Textarea placeholder="请输入您的留言（选填）" value={message} onChange={(e) => setMessage(e.target.value)} />
        </div>
      </section>

      <Separator />

      {/* Order Summary */}
      <section className="p-4">
        <h2 className="text-lg font-medium mb-3">订单明细</h2>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span>商品小计</span>
            <span>¥{subtotal}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>配送费</span>
            <span className="text-green-500">免费</span>
          </div>
          {discount > 0 && (
            <div className="flex items-center justify-between">
              <span>优惠券</span>
              <span className="text-green-500">-¥{discount}</span>
            </div>
          )}
          <Separator />
          <div className="flex items-center justify-between text-lg font-medium">
            <span>实付款</span>
            <span className="text-red-500">¥{total}</span>
          </div>
        </div>
      </section>

      {/* Fixed Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-xs text-muted-foreground">实付款</div>
            <div className="text-lg font-medium text-red-500">¥{total}</div>
          </div>
          <Button
            size="lg"
            className="px-8"
            onClick={handleSubmitOrder}
            disabled={isProcessing}
          >
            {isProcessing ? "提交中..." : "提交订单"}
          </Button>
        </div>
      </div>
    </main>
  )
}
