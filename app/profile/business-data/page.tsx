"use client"

import { useState } from "react"
import { ArrowLeft, TrendingUp, TrendingDown, Users, ShoppingBag, Calendar, Download, Filter } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Mock data for business analytics
const salesData = {
  today: 2680,
  yesterday: 2450,
  weekToDate: 18650,
  monthToDate: 76500,
  compareToYesterday: 9.4,
  compareToLastWeek: 5.2,
  compareToLastMonth: 12.8,
}

const customerData = {
  total: 1280,
  new: 45,
  returning: 32,
  activeMembers: 860,
  compareToLastWeek: 8.5,
}

const orderData = {
  total: 156,
  completed: 142,
  pending: 8,
  cancelled: 6,
  averageValue: 490,
  compareToLastWeek: 3.2,
}

const productData = [
  {
    name: "高端精选水果礼盒",
    sales: 42,
    revenue: 16716,
    growth: 15.2,
  },
  {
    name: "浆果鲜果礼盒",
    sales: 38,
    revenue: 9804,
    growth: 8.7,
  },
  {
    name: "热带水果礼盒",
    sales: 35,
    revenue: 6930,
    growth: 12.3,
  },
  {
    name: "综合水果礼盒",
    sales: 28,
    revenue: 7504,
    growth: -2.5,
  },
  {
    name: "鲜橙柑橘礼盒",
    sales: 25,
    revenue: 4200,
    growth: 5.8,
  },
]

const channelData = [
  {
    name: "官方网站",
    orders: 68,
    percentage: 43.6,
    growth: 10.5,
  },
  {
    name: "微信小程序",
    orders: 42,
    percentage: 26.9,
    growth: 15.8,
  },
  {
    name: "App",
    orders: 25,
    percentage: 16.0,
    growth: 8.2,
  },
  {
    name: "线下门店",
    orders: 21,
    percentage: 13.5,
    growth: -5.3,
  },
]

export default function BusinessDataPage() {
  const router = useRouter()
  const [dateRange, setDateRange] = useState("7days")
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <main className="pb-16">
      {/* Header */}
      <header className="p-4 border-b sticky top-0 bg-white z-10 flex items-center justify-between">
        <div className="flex items-center">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-medium ml-2">经营数据</h1>
        </div>
        <div className="flex items-center gap-2">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-[130px] h-8">
              <SelectValue placeholder="选择时间范围" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">今日</SelectItem>
              <SelectItem value="yesterday">昨日</SelectItem>
              <SelectItem value="7days">近7天</SelectItem>
              <SelectItem value="30days">近30天</SelectItem>
              <SelectItem value="90days">近90天</SelectItem>
            </SelectContent>
          </Select>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="h-8 w-8">
                <Download className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>导出为Excel</DropdownMenuItem>
              <DropdownMenuItem>导出为PDF</DropdownMenuItem>
              <DropdownMenuItem>导出为图片</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Data Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full grid grid-cols-4">
          <TabsTrigger value="overview">概览</TabsTrigger>
          <TabsTrigger value="sales">销售</TabsTrigger>
          <TabsTrigger value="customers">客户</TabsTrigger>
          <TabsTrigger value="products">商品</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4 px-4">
          {/* Sales Overview */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-medium">销售概览</h2>
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                <TrendingUp className="h-3 w-3 mr-1" />
                {salesData.compareToLastWeek}%
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Card>
                <CardContent className="p-3">
                  <div className="text-sm text-muted-foreground">今日销售额</div>
                  <div className="text-2xl font-bold mt-1">¥{salesData.today.toLocaleString()}</div>
                  <div className="flex items-center text-xs mt-1">
                    <span className={salesData.compareToYesterday >= 0 ? "text-green-500" : "text-red-500"}>
                      {salesData.compareToYesterday >= 0 ? "+" : ""}
                      {salesData.compareToYesterday}%
                    </span>
                    <span className="text-muted-foreground ml-1">较昨日</span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-3">
                  <div className="text-sm text-muted-foreground">本月销售额</div>
                  <div className="text-2xl font-bold mt-1">¥{salesData.monthToDate.toLocaleString()}</div>
                  <div className="flex items-center text-xs mt-1">
                    <span className={salesData.compareToLastMonth >= 0 ? "text-green-500" : "text-red-500"}>
                      {salesData.compareToLastMonth >= 0 ? "+" : ""}
                      {salesData.compareToLastMonth}%
                    </span>
                    <span className="text-muted-foreground ml-1">较上月</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Customer Overview */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-medium">客户概览</h2>
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                <TrendingUp className="h-3 w-3 mr-1" />
                {customerData.compareToLastWeek}%
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Card>
                <CardContent className="p-3">
                  <div className="text-sm text-muted-foreground">新增客户</div>
                  <div className="text-2xl font-bold mt-1">{customerData.new}</div>
                  <div className="text-xs text-muted-foreground mt-1">今日</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-3">
                  <div className="text-sm text-muted-foreground">活跃会员</div>
                  <div className="text-2xl font-bold mt-1">{customerData.activeMembers}</div>
                  <div className="text-xs text-muted-foreground mt-1">总计 {customerData.total} 名会员</div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Order Overview */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-medium">订单概览</h2>
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                <TrendingUp className="h-3 w-3 mr-1" />
                {orderData.compareToLastWeek}%
              </Badge>
            </div>
            <Card>
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-muted-foreground">今日订单数</div>
                    <div className="text-2xl font-bold mt-1">{orderData.total}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">平均客单价</div>
                    <div className="text-2xl font-bold mt-1">¥{orderData.averageValue}</div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 text-sm">
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-green-500 mr-1"></div>
                    <span>已完成: {orderData.completed}</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-orange-500 mr-1"></div>
                    <span>处理中: {orderData.pending}</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-red-500 mr-1"></div>
                    <span>已取消: {orderData.cancelled}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Top Products */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-medium">热销商品</h2>
              <Button variant="ghost" size="sm" className="h-8 text-xs" onClick={() => setActiveTab("products")}>
                查看全部
              </Button>
            </div>
            <div className="space-y-2">
              {productData.slice(0, 3).map((product, index) => (
                <Card key={index}>
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div
                          className={`w-6 h-6 rounded-full ${
                            index === 0 ? "bg-amber-500" : index === 1 ? "bg-gray-300" : "bg-amber-700"
                          } text-white flex items-center justify-center text-xs font-medium mr-2`}
                        >
                          {index + 1}
                        </div>
                        <div>
                          <div className="font-medium text-sm">{product.name}</div>
                          <div className="text-xs text-muted-foreground">销量: {product.sales}件</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-sm">¥{product.revenue.toLocaleString()}</div>
                        <div
                          className={`text-xs ${product.growth >= 0 ? "text-green-500" : "text-red-500"} flex items-center`}
                        >
                          {product.growth >= 0 ? (
                            <TrendingUp className="h-3 w-3 mr-0.5" />
                          ) : (
                            <TrendingDown className="h-3 w-3 mr-0.5" />
                          )}
                          {product.growth >= 0 ? "+" : ""}
                          {product.growth}%
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sales Channels */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-medium">销售渠道</h2>
            </div>
            <Card>
              <CardContent className="p-3">
                <div className="space-y-3">
                  {channelData.map((channel, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-sm">{channel.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {channel.orders}单 ({channel.percentage}%)
                        </div>
                      </div>
                      <div
                        className={`text-xs ${channel.growth >= 0 ? "text-green-500" : "text-red-500"} flex items-center`}
                      >
                        {channel.growth >= 0 ? (
                          <TrendingUp className="h-3 w-3 mr-0.5" />
                        ) : (
                          <TrendingDown className="h-3 w-3 mr-0.5" />
                        )}
                        {channel.growth >= 0 ? "+" : ""}
                        {channel.growth}%
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sales" className="mt-4 px-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium">销售分析</h2>
            <Button variant="outline" size="sm" className="h-8">
              <Filter className="h-4 w-4 mr-1" />
              筛选
            </Button>
          </div>

          {/* Sales Metrics */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <Card>
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                    <ShoppingBag className="h-4 w-4 text-orange-500" />
                  </div>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    +{salesData.compareToLastWeek}%
                  </Badge>
                </div>
                <div className="mt-2">
                  <div className="text-sm text-muted-foreground">总销售额</div>
                  <div className="text-2xl font-bold mt-1">¥{salesData.monthToDate.toLocaleString()}</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                    <Calendar className="h-4 w-4 text-blue-500" />
                  </div>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    +{orderData.compareToLastWeek}%
                  </Badge>
                </div>
                <div className="mt-2">
                  <div className="text-sm text-muted-foreground">总订单数</div>
                  <div className="text-2xl font-bold mt-1">{orderData.total}</div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sales Trend */}
          <Card className="mb-6">
            <CardContent className="p-3">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium">销售趋势</h3>
                <Select defaultValue="week">
                  <SelectTrigger className="w-[80px] h-7">
                    <SelectValue placeholder="时间" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="day">日</SelectItem>
                    <SelectItem value="week">周</SelectItem>
                    <SelectItem value="month">月</SelectItem>
                    <SelectItem value="year">年</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="h-40 flex items-end justify-between">
                {[65, 40, 80, 75, 90, 60, 70].map((height, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div
                      className="w-6 bg-orange-500 rounded-t"
                      style={{ height: `${height}%`, opacity: index === 6 ? 1 : 0.7 }}
                    ></div>
                    <div className="text-xs mt-1">{["一", "二", "三", "四", "五", "六", "日"][index]}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Sales by Category */}
          <Card className="mb-6">
            <CardContent className="p-3">
              <h3 className="font-medium mb-3">品类销售占比</h3>
              <div className="flex items-center justify-center mb-3">
                <div className="relative w-32 h-32">
                  {/* This is a placeholder for a pie chart */}
                  <div className="absolute inset-0 rounded-full border-8 border-orange-500"></div>
                  <div
                    className="absolute rounded-full border-8 border-green-500"
                    style={{
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      clipPath: "polygon(50% 0, 100% 0, 100% 100%, 50% 100%)",
                    }}
                  ></div>
                  <div
                    className="absolute rounded-full border-8 border-blue-500"
                    style={{ top: 0, left: 0, right: 0, bottom: 0, clipPath: "polygon(50% 0, 0 0, 0 50%, 50% 50%)" }}
                  ></div>
                  <div
                    className="absolute rounded-full border-8 border-purple-500"
                    style={{
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      clipPath: "polygon(0 50%, 0 100%, 50% 100%, 50% 50%)",
                    }}
                  ></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { name: "礼盒系列", percentage: 45, color: "bg-orange-500" },
                  { name: "单品水果", percentage: 25, color: "bg-green-500" },
                  { name: "进口水果", percentage: 20, color: "bg-blue-500" },
                  { name: "其他", percentage: 10, color: "bg-purple-500" },
                ].map((category, index) => (
                  <div key={index} className="flex items-center">
                    <div className={`w-3 h-3 rounded-full ${category.color} mr-1`}></div>
                    <div className="text-xs">
                      {category.name} ({category.percentage}%)
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Sales by Time */}
          <Card>
            <CardContent className="p-3">
              <h3 className="font-medium mb-3">时段销售分布</h3>
              <div className="h-40 flex items-end justify-between">
                {[20, 15, 10, 25, 40, 60, 80, 45].map((height, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div
                      className="w-6 bg-blue-500 rounded-t"
                      style={{ height: `${height}%`, opacity: index === 5 ? 1 : 0.7 }}
                    ></div>
                    <div className="text-xs mt-1">{`${(index + 1) * 3}时`}</div>
                  </div>
                ))}
              </div>
              <div className="text-xs text-muted-foreground text-center mt-2">高峰期: 18:00 - 21:00</div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customers" className="mt-4 px-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium">客户分析</h2>
            <Button variant="outline" size="sm" className="h-8">
              <Filter className="h-4 w-4 mr-1" />
              筛选
            </Button>
          </div>

          {/* Customer Metrics */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <Card>
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                    <Users className="h-4 w-4 text-purple-500" />
                  </div>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    +{customerData.compareToLastWeek}%
                  </Badge>
                </div>
                <div className="mt-2">
                  <div className="text-sm text-muted-foreground">总客户数</div>
                  <div className="text-2xl font-bold mt-1">{customerData.total}</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                    <Users className="h-4 w-4 text-green-500" />
                  </div>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    +{customerData.new}
                  </Badge>
                </div>
                <div className="mt-2">
                  <div className="text-sm text-muted-foreground">新增客户</div>
                  <div className="text-2xl font-bold mt-1">{customerData.new}</div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Customer Segments */}
          <Card className="mb-6">
            <CardContent className="p-3">
              <h3 className="font-medium mb-3">客户细分</h3>
              <div className="space-y-3">
                {[
                  { name: "普通客户", count: 420, percentage: 32.8 },
                  { name: "银卡会员", count: 380, percentage: 29.7 },
                  { name: "金卡会员", count: 320, percentage: 25.0 },
                  { name: "钻石会员", count: 160, percentage: 12.5 },
                ].map((segment, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between text-sm">
                      <span>{segment.name}</span>
                      <span>
                        {segment.count} ({segment.percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-2 bg-muted mt-1 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${
                          index === 0
                            ? "bg-gray-400"
                            : index === 1
                              ? "bg-gray-500"
                              : index === 2
                                ? "bg-orange-500"
                                : "bg-purple-500"
                        }`}
                        style={{ width: `${segment.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Customer Age Distribution */}
          <Card className="mb-6">
            <CardContent className="p-3">
              <h3 className="font-medium mb-3">年龄分布</h3>
              <div className="h-40 flex items-end justify-between">
                {[15, 35, 60, 45, 30, 10].map((height, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div
                      className="w-8 bg-purple-500 rounded-t"
                      style={{ height: `${height}%`, opacity: index === 2 ? 1 : 0.7 }}
                    ></div>
                    <div className="text-xs mt-1">{`${(index + 1) * 10}岁以下`}</div>
                  </div>
                ))}
              </div>
              <div className="text-xs text-muted-foreground text-center mt-2">主要客户群体: 25-35岁</div>
            </CardContent>
          </Card>

          {/* Customer Retention */}
          <Card>
            <CardContent className="p-3">
              <h3 className="font-medium mb-3">客户留存率</h3>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">30天留存率</span>
                <span className="text-sm font-medium">85%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-green-500" style={{ width: "85%" }}></div>
              </div>
              <div className="flex items-center justify-between mt-3 mb-2">
                <span className="text-sm">60天留存率</span>
                <span className="text-sm font-medium">72%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-blue-500" style={{ width: "72%" }}></div>
              </div>
              <div className="flex items-center justify-between mt-3 mb-2">
                <span className="text-sm">90天留存率</span>
                <span className="text-sm font-medium">65%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-orange-500" style={{ width: "65%" }}></div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="mt-4 px-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium">商品分析</h2>
            <Button variant="outline" size="sm" className="h-8">
              <Filter className="h-4 w-4 mr-1" />
              筛选
            </Button>
          </div>

          {/* Top Products */}
          <div className="mb-6">
            <h3 className="font-medium mb-3">热销商品排行</h3>
            <div className="space-y-3">
              {productData.map((product, index) => (
                <Card key={index}>
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div
                          className={`w-6 h-6 rounded-full ${
                            index === 0
                              ? "bg-amber-500"
                              : index === 1
                                ? "bg-gray-300"
                                : index === 2
                                  ? "bg-amber-700"
                                  : "bg-gray-200"
                          } text-white flex items-center justify-center text-xs font-medium mr-2`}
                        >
                          {index + 1}
                        </div>
                        <div>
                          <div className="font-medium text-sm">{product.name}</div>
                          <div className="text-xs text-muted-foreground">销量: {product.sales}件</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-sm">¥{product.revenue.toLocaleString()}</div>
                        <div
                          className={`text-xs ${product.growth >= 0 ? "text-green-500" : "text-red-500"} flex items-center`}
                        >
                          {product.growth >= 0 ? (
                            <TrendingUp className="h-3 w-3 mr-0.5" />
                          ) : (
                            <TrendingDown className="h-3 w-3 mr-0.5" />
                          )}
                          {product.growth >= 0 ? "+" : ""}
                          {product.growth}%
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Product Categories */}
          <Card className="mb-6">
            <CardContent className="p-3">
              <h3 className="font-medium mb-3">品类销售分析</h3>
              <div className="space-y-3">
                {[
                  { name: "礼盒系列", sales: 156, revenue: 62400, growth: 12.5 },
                  { name: "单品水果", sales: 98, revenue: 19600, growth: 8.2 },
                  { name: "进口水果", sales: 75, revenue: 30000, growth: 15.8 },
                  { name: "其他", sales: 42, revenue: 8400, growth: -2.3 },
                ].map((category, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-sm">{category.name}</div>
                        <div className="text-xs text-muted-foreground">销量: {category.sales}件</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-sm">¥{category.revenue.toLocaleString()}</div>
                        <div
                          className={`text-xs ${category.growth >= 0 ? "text-green-500" : "text-red-500"} flex items-center`}
                        >
                          {category.growth >= 0 ? (
                            <TrendingUp className="h-3 w-3 mr-0.5" />
                          ) : (
                            <TrendingDown className="h-3 w-3 mr-0.5" />
                          )}
                          {category.growth >= 0 ? "+" : ""}
                          {category.growth}%
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Inventory Status */}
          <Card>
            <CardContent className="p-3">
              <h3 className="font-medium mb-3">库存状态</h3>
              <div className="space-y-3">
                {[
                  { name: "高端精选水果礼盒", stock: 45, status: "充足", statusColor: "text-green-500" },
                  { name: "浆果鲜果礼盒", stock: 32, status: "充足", statusColor: "text-green-500" },
                  { name: "热带水果礼盒", stock: 18, status: "适中", statusColor: "text-orange-500" },
                  { name: "综合水果礼盒", stock: 8, status: "偏低", statusColor: "text-red-500" },
                  { name: "鲜橙柑橘礼盒", stock: 25, status: "充足", statusColor: "text-green-500" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-sm">{item.name}</div>
                      <div className="text-xs text-muted-foreground">库存: {item.stock}件</div>
                    </div>
                    <div className={`text-sm ${item.statusColor}`}>{item.status}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </main>
  )
}
