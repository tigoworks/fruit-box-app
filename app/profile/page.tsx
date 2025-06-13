"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ChevronRight,
  Heart,
  BookOpen,
  BarChart3,
  Settings,
  HelpCircle,
  MessageSquare,
  Users,
  Star,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import BottomNavigation from "@/components/bottom-navigation"

export default function Profile() {
  const [isLoggedIn, setIsLoggedIn] = useState(true)

  return (
    <main className="pb-16">
      <header className="p-4 sticky top-0 bg-white z-10 flex items-center justify-between border-b">
        <div className="w-8"></div>
        <h1 className="text-lg font-medium">我的</h1>
        <Link href="/profile/settings">
          <Button variant="ghost" size="icon">
            <Settings className="h-5 w-5" />
          </Button>
        </Link>
      </header>

      {isLoggedIn ? (
        <>
          {/* User Profile */}
          <div className="px-4 py-4">
            <div className="flex items-center gap-3">
              <div className="relative h-16 w-16 rounded-full overflow-hidden">
                <Image src="/images/avatar.jpg" alt="User Avatar" fill className="object-cover" />
              </div>
              <div className="flex-1">
                <div className="flex items-center">
                  <h2 className="font-medium">张小果</h2>
                  <Badge className="ml-2 bg-orange-500">金牌会员</Badge>
                </div>
                <div className="flex items-center mt-1">
                  <span className="text-xs text-muted-foreground">ID: 10086123</span>
                  <span className="text-xs text-muted-foreground mx-2">|</span>
                  <div className="flex items-center">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400 mr-0.5" />
                    <span className="text-xs">4.9</span>
                  </div>
                </div>
              </div>
              <Link href="/profile/edit">
                <Button variant="outline" size="sm" className="flex items-center gap-1">
                  编辑资料
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="mt-3">
              <div className="flex items-center justify-between text-xs">
                <span>会员成长值</span>
                <span className="text-orange-500">1280/2000</span>
              </div>
              <Progress value={64} className="h-1.5 mt-1" />
              <div className="flex items-center justify-between text-xs mt-1">
                <span className="text-muted-foreground">金牌会员</span>
                <span className="text-muted-foreground">钻石会员</span>
              </div>
            </div>
          </div>

          <div className="bg-muted/20 h-2" />

          {/* Order Status */}
          <div className="px-4 py-3">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium">我的订单</h3>
              <Link href="/profile/orders" className="text-sm text-muted-foreground flex items-center">
                全部订单
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-5">
              <Link href="/profile/orders?status=pending" className="flex flex-col items-center">
                <div className="relative">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-credit-card"
                  >
                    <rect width="20" height="14" x="2" y="5" rx="2" />
                    <line x1="2" x2="22" y1="10" y2="10" />
                  </svg>
                  <Badge className="absolute -top-1 -right-1 h-4 w-4 flex items-center justify-center p-0 text-[10px]">
                    2
                  </Badge>
                </div>
                <span className="text-xs mt-1">待付款</span>
              </Link>
              <Link href="/profile/orders?status=processing" className="flex flex-col items-center">
                <div className="relative">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-package"
                  >
                    <path d="m7.5 4.27 9 5.15" />
                    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                    <path d="m3.3 7 8.7 5 8.7-5" />
                    <path d="M12 22V12" />
                  </svg>
                  <Badge className="absolute -top-1 -right-1 h-4 w-4 flex items-center justify-center p-0 text-[10px]">
                    1
                  </Badge>
                </div>
                <span className="text-xs mt-1">待发货</span>
              </Link>
              <Link href="/profile/orders?status=shipped" className="flex flex-col items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-truck"
                >
                  <path d="M5 18H3c-.6 0-1-.4-1-1V7c0-.6.4-1 1-1h10c.6 0 1 .4 1 1v11" />
                  <path d="M14 9h4l4 4v4c0 .6-.4 1-1 1h-2" />
                  <circle cx="7" cy="18" r="2" />
                  <circle cx="17" cy="18" r="2" />
                </svg>
                <span className="text-xs mt-1">待收货</span>
              </Link>
              <Link href="/profile/orders?status=completed" className="flex flex-col items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-check-circle"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <path d="m9 11 3 3L22 4" />
                </svg>
                <span className="text-xs mt-1">已完成</span>
              </Link>
              <Link href="/profile/orders?status=after-sales" className="flex flex-col items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-rotate-ccw"
                >
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
                <span className="text-xs mt-1">售后</span>
              </Link>
            </div>
          </div>

          <div className="bg-muted/20 h-2" />

          {/* Membership Benefits */}
          <div className="px-4 py-3">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium">会员权益</h3>
              <Link href="/profile/membership" className="text-sm text-muted-foreground flex items-center">
                查看详情
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[
                { name: "专属优惠", icon: "🏷️", color: "bg-red-50" },
                { name: "生日礼包", icon: "🎁", color: "bg-pink-50" },
                { name: "积分兑换", icon: "🔄", color: "bg-blue-50" },
                { name: "专属客服", icon: "👨‍💼", color: "bg-green-50" },
              ].map((item) => (
                <Link href={`/profile/membership/${item.name}`} key={item.name} className="text-center">
                  <div
                    className={`w-12 h-12 rounded-full ${item.color} flex items-center justify-center text-xl mx-auto mb-1`}
                  >
                    {item.icon}
                  </div>
                  <span className="text-xs">{item.name}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-muted/20 h-2" />

          {/* My Assets */}
          <div className="px-4 py-3">
            <h3 className="font-medium mb-3">我的资产</h3>
            <div className="grid grid-cols-4 gap-2">
              <Link href="/profile/wallet" className="text-center">
                <div className="text-lg font-medium">¥328</div>
                <span className="text-xs text-muted-foreground">钱包</span>
              </Link>
              <Link href="/profile/coupons" className="text-center">
                <div className="text-lg font-medium">5</div>
                <span className="text-xs text-muted-foreground">优惠券</span>
              </Link>
              <Link href="/profile/points" className="text-center">
                <div className="text-lg font-medium">1280</div>
                <span className="text-xs text-muted-foreground">积分</span>
              </Link>
              <Link href="/profile/gift-cards" className="text-center">
                <div className="text-lg font-medium">2</div>
                <span className="text-xs text-muted-foreground">礼品卡</span>
              </Link>
            </div>
          </div>

          <div className="bg-muted/20 h-2" />

          {/* Recent Orders */}
          <div className="px-4 py-3">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium">最近订单</h3>
              <Link href="/profile/orders" className="text-sm text-muted-foreground flex items-center">
                更多
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="space-y-3">
              {[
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
              ].map((order) => (
                <Link href={`/profile/orders/${order.id}`} key={order.id}>
                  <div className="bg-muted/20 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">订单号: {order.id}</span>
                      <span className={`text-sm ${order.statusColor}`}>{order.status}</span>
                    </div>
                    <div className="space-y-2">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <div className="relative w-12 h-12 rounded-md overflow-hidden flex-shrink-0">
                            <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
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
                    <div className="flex items-center justify-between mt-2 pt-2 border-t">
                      <span className="text-xs text-muted-foreground">{order.date}</span>
                      <span className="text-sm">
                        共{order.items.reduce((sum, item) => sum + item.quantity, 0)}件 合计:
                        <span className="font-medium ml-1">¥{order.total}</span>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-muted/20 h-2" />

          {/* Menu Items */}
          <div className="px-4 py-3">
            <div className="grid gap-1">
              <Link href="/profile/favorites">
                <Button variant="ghost" className="justify-start h-12 w-full">
                  <Heart className="h-5 w-5 mr-3 text-muted-foreground" />
                  <span>我的收藏</span>
                  <ChevronRight className="h-5 w-5 ml-auto text-muted-foreground" />
                </Button>
              </Link>
              <Link href="/profile/courses">
                <Button variant="ghost" className="justify-start h-12 w-full">
                  <BookOpen className="h-5 w-5 mr-3 text-muted-foreground" />
                  <span>我的课程</span>
                  <ChevronRight className="h-5 w-5 ml-auto text-muted-foreground" />
                </Button>
              </Link>
              <Link href="/profile/business-data">
                <Button variant="ghost" className="justify-start h-12 w-full">
                  <BarChart3 className="h-5 w-5 mr-3 text-muted-foreground" />
                  <span>经营数据</span>
                  <ChevronRight className="h-5 w-5 ml-auto text-muted-foreground" />
                </Button>
              </Link>
              <Link href="/profile/messages">
                <Button variant="ghost" className="justify-start h-12 w-full">
                  <MessageSquare className="h-5 w-5 mr-3 text-muted-foreground" />
                  <span>我的消息</span>
                  <Badge className="ml-2 h-5 w-5 flex items-center justify-center p-0">3</Badge>
                  <ChevronRight className="h-5 w-5 ml-auto text-muted-foreground" />
                </Button>
              </Link>
              <Link href="/profile/referrals">
                <Button variant="ghost" className="justify-start h-12 w-full">
                  <Users className="h-5 w-5 mr-3 text-muted-foreground" />
                  <span>邀请好友</span>
                  <ChevronRight className="h-5 w-5 ml-auto text-muted-foreground" />
                </Button>
              </Link>
              <Link href="/help-center">
                <Button variant="ghost" className="justify-start h-12 w-full">
                  <HelpCircle className="h-5 w-5 mr-3 text-muted-foreground" />
                  <span>帮助中心</span>
                  <ChevronRight className="h-5 w-5 ml-auto text-muted-foreground" />
                </Button>
              </Link>
            </div>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="relative w-24 h-24 mb-4">
            <Image src="/images/user-placeholder.png" alt="未登录" fill />
          </div>
          <p className="text-muted-foreground mb-6">登录后查看个人信息</p>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setIsLoggedIn(true)}>
              注册
            </Button>
            <Button onClick={() => setIsLoggedIn(true)}>登录</Button>
          </div>
        </div>
      )}
      <BottomNavigation />
    </main>
  )
}
