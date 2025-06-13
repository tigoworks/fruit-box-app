import Image from "next/image"
import { Check, Calendar, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import BottomNavigation from "@/components/bottom-navigation"

export default function Subscription() {
  return (
    <main className="pb-16">
      <header className="p-4 border-b">
        <h1 className="text-xl font-medium text-center">水果订阅</h1>
      </header>

      <div className="p-4">
        <div className="relative w-full h-48 rounded-lg overflow-hidden mb-6">
          <Image src="/images/subscription-banner.jpg" alt="水果订阅服务" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end">
            <div className="p-4 text-white">
              <h2 className="text-xl font-bold">水果订阅服务</h2>
              <p className="text-sm mt-1">定期配送，新鲜不断</p>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-medium mb-3">订阅优势</h2>
          <div className="grid gap-3">
            {[
              {
                title: "定期配送",
                desc: "按您选择的频率，定期送达新鲜水果",
                icon: <Calendar className="w-5 h-5 text-orange-500" />,
              },
              {
                title: "优先选果",
                desc: "优先挑选当季最新鲜的水果",
                icon: <Check className="w-5 h-5 text-orange-500" />,
              },
              {
                title: "灵活调整",
                desc: "可随时暂停、修改或取消订阅",
                icon: <ArrowRight className="w-5 h-5 text-orange-500" />,
              },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">{item.icon}</div>
                <div>
                  <h3 className="font-medium text-sm">{item.title}</h3>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-medium mb-3">订阅方案</h2>
          <div className="grid gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium">每周精选</h3>
                  <span className="text-sm font-medium text-orange-500">¥168/周</span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">每周配送一次，每次4-5种当季新鲜水果</p>
                <div className="relative h-32 w-full rounded-md overflow-hidden mb-3">
                  <Image src="/images/weekly-box.jpg" alt="每周精选" fill className="object-cover" />
                </div>
                <Button className="w-full">立即订阅</Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium">双周尊享</h3>
                  <span className="text-sm font-medium text-orange-500">¥298/双周</span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">每两周配送一次，每次6-8种精选水果，含进口品种</p>
                <div className="relative h-32 w-full rounded-md overflow-hidden mb-3">
                  <Image src="/images/biweekly-box.jpg" alt="双周尊享" fill className="object-cover" />
                </div>
                <Button className="w-full">立即订阅</Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium">月度豪华</h3>
                  <span className="text-sm font-medium text-orange-500">¥498/月</span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">每月配送一次，每次8-10种高端水果，含稀有品种</p>
                <div className="relative h-32 w-full rounded-md overflow-hidden mb-3">
                  <Image src="/images/monthly-box.jpg" alt="月度豪华" fill className="object-cover" />
                </div>
                <Button className="w-full">立即订阅</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <BottomNavigation />
    </main>
  )
}
