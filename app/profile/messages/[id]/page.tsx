"use client"

import { ArrowLeft, Share2 } from "lucide-react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"

// Mock message details
const messageDetails = {
  "sys-1": {
    id: "sys-1",
    title: "会员等级提升通知",
    content: `尊敬的张小果用户：

您好！

我们很高兴地通知您，根据您近期在果礼的消费和活动参与情况，您的会员等级已经从银卡会员提升至金卡会员！

作为金卡会员，您将享受以下专属权益：

1. 购物享受9.5折优惠（原银卡9.8折）
2. 生日当月赠送价值100元的精选水果礼盒
3. 每月可使用2次免费配送服务（原银卡1次）
4. 新品上市优先购买权
5. 专属客服一对一服务

您的金卡会员有效期至：2024年6月15日

感谢您一直以来对果礼的支持与信任，我们将继续为您提供更优质的产品和服务！

果礼团队
2023年6月15日`,
    date: "2023-06-15 14:30",
    type: "system",
  },
  "sys-2": {
    id: "sys-2",
    title: "618促销活动开始",
    content: `尊敬的果礼用户：

618年中大促正式开始啦！

活动时间：6月1日-6月18日

活动内容：
1. 全场商品低至5折起
2. 满200减30，满400减80，满600减150
3. 新用户首单立减50元
4. 每天10:00、14:00、20:00准时开启限时秒杀
5. 邀请好友注册，双方各得50元优惠券

更多惊喜等你来发现！抢购从速，先到先得！

果礼团队
2023年6月12日`,
    date: "2023-06-12 10:15",
    type: "system",
  },
  "order-1": {
    id: "order-1",
    title: "订单已发货",
    content: `尊敬的张小果用户：

您的订单 #202306150001 已于2023年6月15日16:45发货。

订单信息：
- 订单号：202306150001
- 商品：高端精选水果礼盒 x1
- 配送方式：顺丰速运
- 运单号：SF1234567890
- 预计送达时间：2023年6月18日

您可以通过"我的订单"页面查看物流详情。如有任何问题，请随时联系我们的客服。

感谢您的购买！

果礼团队
2023年6月15日`,
    date: "2023-06-15 16:45",
    type: "order",
    orderId: "202306150001",
  },
  "chat-1": {
    id: "chat-1",
    title: "客服消息",
    content: `您好，张小果用户：

关于您反馈的水果新鲜度问题，我们深表歉意。

经过核实，您购买的浆果鲜果礼盒确实存在部分草莓不够新鲜的情况。我们已经联系配送员，将为您重新配送一份全新的浆果鲜果礼盒，并额外赠送一盒精选车厘子，以表歉意。

请问您什么时候方便收货？我们会根据您的时间安排配送。

如有任何其他问题，请随时联系我。

果礼客服 - 小李
2023年6月15日`,
    date: "2023-06-15 15:20",
    type: "chat",
    sender: "果礼客服",
  },
}

export default function MessageDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const messageId = params.id as string
  const message = messageDetails[messageId as keyof typeof messageDetails]

  if (!message) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-2xl font-bold mb-4">消息不存在</h1>
        <Button onClick={() => router.push("/profile/messages")}>返回消息列表</Button>
      </div>
    )
  }

  const handleShare = () => {
    toast({
      title: "分享成功",
      description: "消息链接已复制到剪贴板",
    })
  }

  const handleDelete = () => {
    toast({
      title: "删除成功",
      description: "消息已成功删除",
    })
    router.push("/profile/messages")
  }

  return (
    <main className="pb-16">
      {/* Header */}
      <header className="p-4 border-b sticky top-0 bg-white z-10 flex items-center justify-between">
        <div className="flex items-center">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-medium ml-2">消息详情</h1>
        </div>
        <Button variant="ghost" size="icon" onClick={handleShare}>
          <Share2 className="h-5 w-5" />
        </Button>
      </header>

      <div className="p-4">
        <h2 className="text-xl font-medium">{message.title}</h2>
        <div className="flex items-center text-sm text-muted-foreground mt-1">
          <span>{message.type === "chat" ? message.sender : "果礼官方"}</span>
          <span className="mx-1">•</span>
          <span>{message.date}</span>
        </div>

        <Separator className="my-4" />

        <div className="whitespace-pre-line text-sm">{message.content}</div>

        {message.type === "order" && (
          <div className="mt-6">
            <Button className="w-full" onClick={() => router.push(`/profile/orders/${message.orderId}`)}>
              查看订单详情
            </Button>
          </div>
        )}

        {message.type === "chat" && (
          <div className="mt-6">
            <Button className="w-full">回复消息</Button>
          </div>
        )}

        <div className="mt-4">
          <Button variant="outline" className="w-full" onClick={handleDelete}>
            删除消息
          </Button>
        </div>
      </div>
    </main>
  )
}
