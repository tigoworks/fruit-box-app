"use client"

import { useState } from "react"
import { ArrowLeft, Bell, ShoppingBag, Gift, Trash2 } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

// Mock messages data
const messages = {
  system: [
    {
      id: "sys-1",
      title: "会员等级提升通知",
      content: "恭喜您！您的会员等级已提升至金牌会员，可享受更多专属优惠。",
      date: "2023-06-15 14:30",
      isRead: false,
      icon: <Bell className="h-5 w-5 text-blue-500" />,
    },
    {
      id: "sys-2",
      title: "618促销活动开始",
      content: "618年中大促已开始，全场商品低至5折，更有满减优惠券可领取！",
      date: "2023-06-12 10:15",
      isRead: true,
      icon: <Gift className="h-5 w-5 text-red-500" />,
    },
    {
      id: "sys-3",
      title: "新品上架通知",
      content: "您关注的进口水果礼盒已上架，限时9折优惠，先到先得！",
      date: "2023-06-10 09:20",
      isRead: true,
      icon: <Bell className="h-5 w-5 text-blue-500" />,
    },
  ],
  order: [
    {
      id: "order-1",
      title: "订单已发货",
      content: "您的订单 #202306150001 已发货，预计3天内送达，请保持电话畅通。",
      date: "2023-06-15 16:45",
      isRead: false,
      orderId: "202306150001",
      icon: <ShoppingBag className="h-5 w-5 text-green-500" />,
    },
    {
      id: "order-2",
      title: "订单已完成",
      content: "您的订单 #202306120002 已完成，感谢您的购买！期待您的评价。",
      date: "2023-06-14 11:30",
      isRead: true,
      orderId: "202306120002",
      icon: <ShoppingBag className="h-5 w-5 text-green-500" />,
    },
    {
      id: "order-3",
      title: "订单待付款提醒",
      content: "您的订单 #202306080003 尚未支付，请在24小时内完成支付，否则订单将自动取消。",
      date: "2023-06-08 16:50",
      isRead: true,
      orderId: "202306080003",
      icon: <ShoppingBag className="h-5 w-5 text-orange-500" />,
    },
  ],
  chat: [
    {
      id: "chat-1",
      title: "客服消息",
      content: "您好，关于您反馈的水果新鲜度问题，我们已经联系配送员，将为您重新配送一份，请问您什么时候方便收货？",
      date: "2023-06-15 15:20",
      isRead: false,
      avatar: "/images/customer-service.jpg",
      sender: "果礼客服",
    },
    {
      id: "chat-2",
      title: "客服消息",
      content: "您好，您购买的高端精选水果礼盒已发货，请问您收到后对商品满意吗？如有任何问题，随时联系我们。",
      date: "2023-06-13 10:45",
      isRead: true,
      avatar: "/images/customer-service.jpg",
      sender: "果礼客服",
    },
  ],
}

export default function MessagesPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("all")
  const [selectedMessages, setSelectedMessages] = useState<string[]>([])
  const [isEditing, setIsEditing] = useState(false)

  // Combine all messages for the "all" tab
  const allMessages = [
    ...messages.system.map((msg) => ({ ...msg, type: "system" })),
    ...messages.order.map((msg) => ({ ...msg, type: "order" })),
    ...messages.chat.map((msg) => ({ ...msg, type: "chat" })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const currentMessages = activeTab === "all" ? allMessages : messages[activeTab as keyof typeof messages]

  const unreadCount = {
    all: allMessages.filter((msg) => !msg.isRead).length,
    system: messages.system.filter((msg) => !msg.isRead).length,
    order: messages.order.filter((msg) => !msg.isRead).length,
    chat: messages.chat.filter((msg) => !msg.isRead).length,
  }

  const handleToggleSelect = (id: string) => {
    if (selectedMessages.includes(id)) {
      setSelectedMessages(selectedMessages.filter((item) => item !== id))
    } else {
      setSelectedMessages([...selectedMessages, id])
    }
  }

  const handleSelectAll = () => {
    if (selectedMessages.length === currentMessages.length) {
      setSelectedMessages([])
    } else {
      setSelectedMessages(currentMessages.map((msg) => msg.id))
    }
  }

  const handleMarkAsRead = () => {
    toast({
      title: "标记成功",
      description: `已将 ${selectedMessages.length} 条消息标记为已读`,
    })
    setSelectedMessages([])
    setIsEditing(false)
  }

  const handleDeleteMessages = () => {
    toast({
      title: "删除成功",
      description: `已删除 ${selectedMessages.length} 条消息`,
    })
    setSelectedMessages([])
    setIsEditing(false)
  }

  const handleMessageClick = (message: any) => {
    if (isEditing) {
      handleToggleSelect(message.id)
    } else {
      // Navigate to message detail or mark as read
      if (message.type === "order" && message.orderId) {
        router.push(`/profile/orders/${message.orderId}`)
      } else {
        router.push(`/profile/messages/${message.id}`)
      }
    }
  }

  return (
    <main className="pb-16">
      {/* Header */}
      <header className="p-4 border-b sticky top-0 bg-white z-10 flex items-center justify-between">
        <div className="flex items-center">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-medium ml-2">我的消息</h1>
        </div>
        <Button variant="ghost" size="sm" onClick={() => setIsEditing(!isEditing)}>
          {isEditing ? "完成" : "编辑"}
        </Button>
      </header>

      {/* Messages Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full grid grid-cols-4">
          <TabsTrigger value="all" className="relative">
            全部
            {unreadCount.all > 0 && (
              <Badge className="absolute -top-1 -right-1 h-4 w-4 flex items-center justify-center p-0 text-[10px]">
                {unreadCount.all}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="system" className="relative">
            系统
            {unreadCount.system > 0 && (
              <Badge className="absolute -top-1 -right-1 h-4 w-4 flex items-center justify-center p-0 text-[10px]">
                {unreadCount.system}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="order" className="relative">
            订单
            {unreadCount.order > 0 && (
              <Badge className="absolute -top-1 -right-1 h-4 w-4 flex items-center justify-center p-0 text-[10px]">
                {unreadCount.order}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="chat" className="relative">
            聊天
            {unreadCount.chat > 0 && (
              <Badge className="absolute -top-1 -right-1 h-4 w-4 flex items-center justify-center p-0 text-[10px]">
                {unreadCount.chat}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        {isEditing && (
          <div className="flex items-center justify-between px-4 py-2 bg-muted/20">
            <div className="flex items-center">
              <Button variant="ghost" size="sm" onClick={handleSelectAll}>
                {selectedMessages.length === currentMessages.length ? "取消全选" : "全选"}
              </Button>
              <span className="text-sm ml-2">
                已选择 {selectedMessages.length}/{currentMessages.length}
              </span>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleMarkAsRead} disabled={selectedMessages.length === 0}>
                标为已读
              </Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" size="sm" disabled={selectedMessages.length === 0}>
                    删除
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>确认删除</AlertDialogTitle>
                    <AlertDialogDescription>
                      确定要删除选中的 {selectedMessages.length} 条消息吗？此操作无法撤销。
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>取消</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDeleteMessages}>确认删除</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        )}

        <TabsContent value={activeTab} className="mt-4 px-4">
          {currentMessages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="relative w-24 h-24 mb-4">
                <Image src="/images/empty-messages.png" alt="暂无消息" fill />
              </div>
              <p className="text-muted-foreground mb-6">暂无消息</p>
            </div>
          ) : (
            <div className="space-y-4">
              {currentMessages.map((message: any) => (
                <div
                  key={message.id}
                  className={`bg-muted/20 rounded-lg p-3 ${!message.isRead ? "border-l-4 border-orange-500" : ""}`}
                  onClick={() => handleMessageClick(message)}
                >
                  <div className="flex gap-3">
                    {isEditing && (
                      <div className="flex items-center justify-center">
                        <div
                          className={`w-5 h-5 rounded-full border ${
                            selectedMessages.includes(message.id)
                              ? "bg-orange-500 border-orange-500"
                              : "border-gray-300"
                          } flex items-center justify-center`}
                          onClick={(e) => {
                            e.stopPropagation()
                            handleToggleSelect(message.id)
                          }}
                        >
                          {selectedMessages.includes(message.id) && (
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="text-white"
                            >
                              <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                          )}
                        </div>
                      </div>
                    )}
                    <div className="flex-shrink-0">
                      {message.type === "chat" ? (
                        <div className="relative w-10 h-10 rounded-full overflow-hidden">
                          <Image
                            src={message.avatar || "/placeholder.svg"}
                            alt={message.sender}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                          {message.icon}
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium">{message.title}</h3>
                        {!isEditing && !message.isRead && <div className="w-2 h-2 rounded-full bg-orange-500"></div>}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{message.content}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-muted-foreground">{message.date}</span>
                        {message.type === "order" && (
                          <Button variant="ghost" size="sm" className="h-6 text-xs">
                            查看订单
                          </Button>
                        )}
                        {message.type === "chat" && (
                          <Button variant="ghost" size="sm" className="h-6 text-xs">
                            回复
                          </Button>
                        )}
                      </div>
                    </div>
                    {!isEditing && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-muted-foreground flex-shrink-0"
                        onClick={(e) => {
                          e.stopPropagation()
                          toast({
                            title: "已删除",
                            description: "消息已成功删除",
                          })
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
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
