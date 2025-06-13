"use client"

import { useState } from "react"
import { ArrowLeft, Search, ChevronRight, MessageSquare, Phone, Mail, HelpCircle } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function HelpCenter() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <main className="pb-16">
      <header className="p-4 border-b sticky top-0 bg-white z-10 flex items-center">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-medium flex-1 text-center">帮助中心</h1>
      </header>

      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="搜索问题..."
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="px-4 mb-6">
        <h2 className="text-lg font-medium mb-3">常见问题</h2>
        <div className="space-y-4">
          <Card>
            <CardContent className="p-4">
              <h3 className="font-medium mb-2">如何查询订单状态？</h3>
              <p className="text-sm text-muted-foreground">
                您可以在「我的」-「我的订单」中查看所有订单的状态。
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <h3 className="font-medium mb-2">水果新鲜度如何保证？</h3>
              <p className="text-sm text-muted-foreground">
                我们采用冷链物流配送，确保水果在运输过程中保持最佳温度。
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <h3 className="font-medium mb-2">支持哪些支付方式？</h3>
              <p className="text-sm text-muted-foreground">
                我们支持微信支付、支付宝、银行卡支付等多种支付方式。
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="px-4 mb-6">
        <h2 className="text-lg font-medium mb-3">联系客服</h2>
        <div className="space-y-3">
          <Card>
            <CardContent className="p-3 flex items-center">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <MessageSquare className="h-5 w-5 text-blue-500" />
              </div>
              <div className="ml-3 flex-1">
                <div className="font-medium">在线客服</div>
                <div className="text-xs text-muted-foreground">9:00-22:00</div>
              </div>
              <Button size="sm">立即咨询</Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-3 flex items-center">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                <Phone className="h-5 w-5 text-green-500" />
              </div>
              <div className="ml-3 flex-1">
                <div className="font-medium">客服电话</div>
                <div className="text-xs text-muted-foreground">400-888-8888</div>
              </div>
              <Button size="sm" variant="outline">
                拨打电话
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
} 