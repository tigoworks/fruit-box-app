"use client"

import { useState } from "react"
import { ArrowLeft, Copy, Share2 } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import BottomNavigation from "@/components/bottom-navigation"

// Mock data
const referralData = {
  code: "FRUIT888",
  totalInvited: 12,
  pendingInvites: 3,
  totalRewards: "¥120.00",
  availableRewards: "¥45.00",
  qrCodeUrl: "/placeholder.svg?height=200&width=200",
}

const friends = [
  {
    id: 1,
    name: "张小明",
    avatar: "/placeholder.svg?height=40&width=40",
    joinDate: "2023-05-12",
    status: "已购买",
    reward: "¥15.00",
  },
  {
    id: 2,
    name: "李华",
    avatar: "/placeholder.svg?height=40&width=40",
    joinDate: "2023-06-03",
    status: "已购买",
    reward: "¥15.00",
  },
  {
    id: 3,
    name: "王芳",
    avatar: "/placeholder.svg?height=40&width=40",
    joinDate: "2023-06-15",
    status: "已购买",
    reward: "¥15.00",
  },
  {
    id: 4,
    name: "赵小红",
    avatar: "/placeholder.svg?height=40&width=40",
    joinDate: "2023-07-22",
    status: "已注册",
    reward: "待购买",
  },
  {
    id: 5,
    name: "刘伟",
    avatar: "/placeholder.svg?height=40&width=40",
    joinDate: "2023-08-05",
    status: "已注册",
    reward: "待购买",
  },
]

const rewards = [
  {
    id: 1,
    type: "优惠券",
    value: "¥15.00",
    description: "邀请好友张小明首次购买奖励",
    date: "2023-05-15",
    status: "已使用",
  },
  {
    id: 2,
    type: "优惠券",
    value: "¥15.00",
    description: "邀请好友李华首次购买奖励",
    date: "2023-06-10",
    status: "可使用",
  },
  {
    id: 3,
    type: "积分",
    value: "500积分",
    description: "邀请好友王芳首次购买奖励",
    date: "2023-06-20",
    status: "已入账",
  },
  {
    id: 4,
    type: "优惠券",
    value: "¥15.00",
    description: "邀请好友达到3人奖励",
    date: "2023-06-20",
    status: "可使用",
  },
  {
    id: 5,
    type: "优惠券",
    value: "¥30.00",
    description: "邀请好友达到5人奖励",
    date: "2023-08-10",
    status: "可使用",
  },
]

export default function ReferralsPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("invite")

  const handleCopyCode = () => {
    navigator.clipboard.writeText(referralData.code)
    toast({
      title: "复制成功",
      description: "邀请码已复制到剪贴板",
    })
  }

  const handleShare = () => {
    // In a real app, this would use the Web Share API
    toast({
      title: "分享成功",
      description: "邀请链接已复制到剪贴板",
    })
  }

  return (
    <main className="pb-16">
      {/* Header */}
      <header className="p-4 border-b sticky top-0 bg-white z-10 flex items-center">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-medium flex-1 text-center">邀请好友</h1>
      </header>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-3 w-full">
          <TabsTrigger value="invite">邀请</TabsTrigger>
          <TabsTrigger value="friends">好友</TabsTrigger>
          <TabsTrigger value="rewards">奖励</TabsTrigger>
        </TabsList>

        {/* Invite Tab */}
        <TabsContent value="invite" className="p-4">
          <Card className="mb-6">
            <CardContent className="p-6 flex flex-col items-center">
              <div className="text-center mb-4">
                <h2 className="text-lg font-medium mb-1">我的邀请码</h2>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-2xl font-bold tracking-wider">{referralData.code}</span>
                  <Button variant="ghost" size="icon" onClick={handleCopyCode}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="border-2 border-dashed border-muted-foreground/20 rounded-lg p-2 mb-4">
                <Image
                  src={referralData.qrCodeUrl || "/placeholder.svg"}
                  alt="邀请二维码"
                  width={200}
                  height={200}
                  className="rounded"
                />
              </div>

              <Button className="w-full mb-3" onClick={handleShare}>
                <Share2 className="h-4 w-4 mr-2" />
                分享邀请链接
              </Button>

              <div className="grid grid-cols-3 w-full gap-3 text-center">
                <div className="bg-muted/30 rounded-lg p-3">
                  <div className="text-lg font-bold">{referralData.totalInvited}</div>
                  <div className="text-xs text-muted-foreground">已邀请</div>
                </div>
                <div className="bg-muted/30 rounded-lg p-3">
                  <div className="text-lg font-bold">{referralData.pendingInvites}</div>
                  <div className="text-xs text-muted-foreground">待购买</div>
                </div>
                <div className="bg-muted/30 rounded-lg p-3">
                  <div className="text-lg font-bold">{referralData.totalRewards}</div>
                  <div className="text-xs text-muted-foreground">总奖励</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mb-6">
            <h3 className="font-medium mb-3">活动规则</h3>
            <Card>
              <CardContent className="p-4 text-sm">
                <ol className="list-decimal pl-4 space-y-2">
                  <li>邀请好友注册并完成首单，您将获得15元优惠券</li>
                  <li>累计邀请3位好友，额外奖励15元优惠券</li>
                  <li>累计邀请5位好友，额外奖励30元优惠券</li>
                  <li>累计邀请10位好友，额外奖励50元优惠券和1000积分</li>
                  <li>被邀请的好友首单可享受9折优惠</li>
                </ol>
                <div className="mt-3 text-xs text-muted-foreground">活动最终解释权归水果礼盒公司所有</div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-muted/20">
            <CardContent className="p-4">
              <h3 className="font-medium mb-2">邀请步骤</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
                    1
                  </div>
                  <div>
                    <div className="font-medium">分享邀请码或链接</div>
                    <div className="text-xs text-muted-foreground">将您的专属邀请码或链接分享给好友</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
                    2
                  </div>
                  <div>
                    <div className="font-medium">好友注册</div>
                    <div className="text-xs text-muted-foreground">好友通过您的邀请链接注册账号</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
                    3
                  </div>
                  <div>
                    <div className="font-medium">好友下单</div>
                    <div className="text-xs text-muted-foreground">好友完成首次购买</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
                    4
                  </div>
                  <div>
                    <div className="font-medium">获得奖励</div>
                    <div className="text-xs text-muted-foreground">您和好友都将获得相应奖励</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Friends Tab */}
        <TabsContent value="friends" className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium">已邀请的好友</h2>
            <Badge variant="outline">{friends.length}位好友</Badge>
          </div>

          <div className="space-y-3">
            {friends.map((friend) => (
              <Card key={friend.id}>
                <CardContent className="p-3 flex items-center">
                  <Image
                    src={friend.avatar || "/placeholder.svg"}
                    alt={friend.name}
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                  <div className="ml-3 flex-1">
                    <div className="font-medium">{friend.name}</div>
                    <div className="text-xs text-muted-foreground">注册时间: {friend.joinDate}</div>
                  </div>
                  <div className="text-right">
                    <Badge variant={friend.status === "已购买" ? "default" : "outline"} className="mb-1">
                      {friend.status}
                    </Badge>
                    <div className="text-xs text-muted-foreground">
                      {friend.status === "已购买" ? `奖励: ${friend.reward}` : friend.reward}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {friends.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="relative w-20 h-20 mb-4">
                <Image src="/placeholder.svg?height=80&width=80" alt="暂无好友" width={80} height={80} />
              </div>
              <p className="text-muted-foreground mb-4">您还没有邀请好友</p>
              <Button onClick={() => setActiveTab("invite")}>立即邀请</Button>
            </div>
          )}
        </TabsContent>

        {/* Rewards Tab */}
        <TabsContent value="rewards" className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium">我的奖励</h2>
            <div className="text-sm">
              可用奖励: <span className="font-bold text-primary">{referralData.availableRewards}</span>
            </div>
          </div>

          <div className="space-y-3">
            {rewards.map((reward) => (
              <Card key={reward.id}>
                <CardContent className="p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <Badge variant="outline" className="mr-2">
                        {reward.type}
                      </Badge>
                      <span className="font-bold">{reward.value}</span>
                    </div>
                    <Badge
                      variant={
                        reward.status === "已使用" ? "outline" : reward.status === "可使用" ? "default" : "secondary"
                      }
                    >
                      {reward.status}
                    </Badge>
                  </div>
                  <div className="text-sm">{reward.description}</div>
                  <div className="text-xs text-muted-foreground mt-1">获得时间: {reward.date}</div>
                  {reward.status === "可使用" && reward.type === "优惠券" && (
                    <Button variant="outline" size="sm" className="w-full mt-2">
                      立即使用
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {rewards.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="relative w-20 h-20 mb-4">
                <Image src="/placeholder.svg?height=80&width=80" alt="暂无奖励" width={80} height={80} />
              </div>
              <p className="text-muted-foreground mb-4">您还没有获得奖励</p>
              <Button onClick={() => setActiveTab("invite")}>立即邀请</Button>
            </div>
          )}
        </TabsContent>
      </Tabs>

      <BottomNavigation />
    </main>
  )
}
