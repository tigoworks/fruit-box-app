"use client"

import { ArrowLeft, ThumbsUp, ThumbsDown, Share2 } from "lucide-react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"

// Mock FAQ details
const faqDetails = {
  "order-1": {
    id: "order-1",
    question: "如何查询我的订单状态？",
    answer:
      "您可以在「我的」-「我的订单」中查看所有订单的状态。订单状态包括待付款、待发货、待收货和已完成等。点击具体订单可以查看更详细的订单信息和物流状态。\n\n如果您在App中找不到您的订单，可能是因为：\n\n1. 您使用了不同的账号下单\n2. 订单已被取消或删除\n3. 系统延迟，请稍后再试\n\n如果您确认以上情况都不存在，请联系客服提供订单号或下单手机号，我们会为您查询。",
    category: "订单相关",
    helpful: 128,
    notHelpful: 12,
    relatedQuestions: [
      {
        id: "order-2",
        question: "下单后多久发货？",
      },
      {
        id: "order-3",
        question: "如何取消订单？",
      },
      {
        id: "delivery-1",
        question: "配送范围和时间是怎样的？",
      },
    ],
  },
  "delivery-3": {
    id: "delivery-3",
    question: "收到的商品损坏了怎么办？",
    answer:
      "请您在收到商品后立即检查。如发现商品损坏，请按照以下步骤处理：\n\n1. 第一时间拍照保留证据，包括包装箱、损坏的商品等\n2. 在App中找到对应订单，点击「申请售后」\n3. 选择「商品损坏」原因，并上传照片证据\n4. 提交申请后，客服会在24小时内与您联系\n\n我们会根据实际情况为您安排重新发货或退款。如果是轻微损坏但不影响食用，我们也可能提供部分退款作为补偿。\n\n注意：为了保障您的权益，请在收到商品后48小时内提出申请。",
    category: "配送相关",
    helpful: 156,
    notHelpful: 8,
    relatedQuestions: [
      {
        id: "delivery-1",
        question: "配送范围和时间是怎样的？",
      },
      {
        id: "delivery-2",
        question: "如何修改收货地址？",
      },
      {
        id: "product-1",
        question: "如何保证水果的新鲜度？",
      },
    ],
  },
  "product-1": {
    id: "product-1",
    question: "如何保证水果的新鲜度？",
    answer:
      "我们采用多种措施确保水果的新鲜度：\n\n1. 源头把控：与优质果园直接合作，确保水果从采摘到包装的全程质量控制\n2. 严格筛选：每一批水果都经过严格的品质检测，不合格的水果会被淘汰\n3. 冷链物流：全程冷链配送，确保水果在运输过程中保持最佳温度\n4. 及时配送：我们会根据水果的保鲜期安排最合理的配送时间\n5. 专业包装：使用专业的保鲜包装，延长水果的保鲜期\n\n此外，我们还会根据不同水果的特性，采用不同的保鲜方法。例如，对于容易碰伤的浆果类水果，我们会使用特殊的缓冲包装；对于需要后熟的水果，我们会在最佳时机发货，确保您收到后能够享用到口感最佳的水果。",
    category: "商品相关",
    helpful: 203,
    notHelpful: 15,
    relatedQuestions: [
      {
        id: "product-2",
        question: "礼盒中的水果种类可以自选吗？",
      },
      {
        id: "product-3",
        question: "水果有农药残留吗？",
      },
      {
        id: "delivery-3",
        question: "收到的商品损坏了怎么办？",
      },
    ],
  },
  "payment-1": {
    id: "payment-1",
    question: "支持哪些支付方式？",
    answer:
      "我们支持多种支付方式，以满足不同用户的需求：\n\n1. 微信支付\n2. 支付宝\n3. 银行卡支付（支持大部分国内银行卡）\n4. Apple Pay（iOS设备）\n5. 余额支付（账户余额）\n6. 礼品卡支付\n\n您可以在结算页面选择您偏好的支付方式。对于大额订单，我们也支持分期付款（仅限部分银行卡）。\n\n如果您在支付过程中遇到任何问题，请联系我们的客服团队获取帮助。",
    category: "支付相关",
    helpful: 142,
    notHelpful: 5,
    relatedQuestions: [
      {
        id: "payment-2",
        question: "如何申请发票？",
      },
      {
        id: "order-1",
        question: "如何查询我的订单状态？",
      },
      {
        id: "order-3",
        question: "如何取消订单？",
      },
    ],
  },
}

export default function FAQDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const faqId = params.id as string
  const faq = faqDetails[faqId as keyof typeof faqDetails]

  if (!faq) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-2xl font-bold mb-4">问题不存在</h1>
        <Button onClick={() => router.push("/help-center")}>返回帮助中心</Button>
      </div>
    )
  }

  const handleShare = () => {
    toast({
      title: "分享成功",
      description: "问题链接已复制到剪贴板",
    })
  }

  const handleFeedback = (isHelpful: boolean) => {
    toast({
      title: "感谢您的反馈",
      description: isHelpful ? "我们很高兴这个回答对您有帮助" : "我们会继续改进我们的回答",
    })
  }

  return (
    <main className="pb-16">
      {/* Header */}
      <header className="p-4 border-b sticky top-0 bg-white z-10 flex items-center justify-between">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-medium flex-1 text-center">帮助详情</h1>
        <Button variant="ghost" size="icon" onClick={handleShare}>
          <Share2 className="h-5 w-5" />
        </Button>
      </header>

      <div className="p-4">
        <Badge variant="outline" className="mb-2">
          {faq.category}
        </Badge>
        <h2 className="text-xl font-medium mb-4">{faq.question}</h2>

        <div className="text-sm whitespace-pre-line mb-6">{faq.answer}</div>

        <div className="flex items-center justify-between mb-6">
          <div className="text-sm text-muted-foreground">这个回答是否有帮助？</div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={() => handleFeedback(true)}>
              <ThumbsUp className="h-4 w-4 mr-1" />
              有帮助 ({faq.helpful})
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleFeedback(false)}>
              <ThumbsDown className="h-4 w-4 mr-1" />
              没帮助 ({faq.notHelpful})
            </Button>
          </div>
        </div>

        <Separator className="mb-6" />

        <div className="mb-6">
          <h3 className="font-medium mb-3">相关问题</h3>
          <div className="space-y-2">
            {faq.relatedQuestions.map((question) => (
              <Card
                key={question.id}
                className="cursor-pointer"
                onClick={() => router.push(`/help-center/${question.id}`)}
              >
                <CardContent className="p-3 flex items-center justify-between">
                  <div className="font-medium text-sm">{question.question}</div>
                  <ArrowLeft className="h-4 w-4 text-muted-foreground rotate-180" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">还有其他问题？</h3>
          <Card className="bg-muted/20">
            <CardContent className="p-4">
              <p className="text-sm mb-3">如果您没有找到需要的答案，可以联系我们的客服团队获取帮助</p>
              <div className="flex gap-2">
                <Button className="flex-1">在线客服</Button>
                <Button variant="outline" className="flex-1">
                  电话咨询
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
