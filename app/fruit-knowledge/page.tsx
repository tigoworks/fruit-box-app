import Image from "next/image"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import BottomNavigation from "@/components/bottom-navigation"

export default function FruitKnowledge() {
  return (
    <main className="pb-16">
      <header className="p-4 border-b">
        <h1 className="text-xl font-medium text-center">水果百科</h1>
      </header>

      <div className="p-4">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input placeholder="搜索水果知识..." className="pl-9" />
        </div>

        <Tabs defaultValue="nutrition" className="w-full">
          <TabsList className="w-full grid grid-cols-3">
            <TabsTrigger value="nutrition">营养价值</TabsTrigger>
            <TabsTrigger value="selection">挑选技巧</TabsTrigger>
            <TabsTrigger value="storage">保存方法</TabsTrigger>
          </TabsList>

          <TabsContent value="nutrition" className="space-y-4 mt-4">
            {[
              {
                fruit: "草莓",
                image: "/images/strawberry.jpg",
                content: "草莓富含维生素C、膳食纤维和抗氧化物质，有助于增强免疫力、改善消化系统健康，并具有抗炎作用。",
              },
              {
                fruit: "蓝莓",
                image: "/images/blueberry.jpg",
                content: "蓝莓被誉为“超级食物”，富含花青素，有助于改善视力、增强记忆力，并具有抗氧化和抗衰老的功效。",
              },
              {
                fruit: "猕猴桃",
                image: "/images/kiwi.jpg",
                content: "猕猴桃含有丰富的维生素C、维生素K、维生素E和钾，有助于增强免疫力、促进消化和维持心脏健康。",
              },
            ].map((item, index) => (
              <Card key={index}>
                <CardContent className="p-4 flex gap-3">
                  <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
                    <Image src={item.image || "/placeholder.svg"} alt={item.fruit} fill className="object-cover" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm mb-1">{item.fruit}的营养价值</h3>
                    <p className="text-xs text-muted-foreground">{item.content}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="selection" className="space-y-4 mt-4">
            {[
              {
                fruit: "西瓜",
                image: "/images/watermelon.jpg",
                content: "挑选西瓜时，寻找表面有光泽、敲击声音浑厚、底部黄色斑点明显的西瓜，这些通常表示西瓜已经成熟。",
              },
              {
                fruit: "芒果",
                image: "/images/mango.jpg",
                content: "成熟的芒果会散发出甜香味，轻轻按压时有弹性但不会太软，颜色鲜艳且均匀。",
              },
              {
                fruit: "葡萄",
                image: "/images/grape.jpg",
                content: "选择葡萄时，应挑选果粒饱满、颜色均匀、果梗新鲜绿色的葡萄，避免有霉斑或破损的果实。",
              },
            ].map((item, index) => (
              <Card key={index}>
                <CardContent className="p-4 flex gap-3">
                  <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
                    <Image src={item.image || "/placeholder.svg"} alt={item.fruit} fill className="object-cover" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm mb-1">{item.fruit}的挑选技巧</h3>
                    <p className="text-xs text-muted-foreground">{item.content}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="storage" className="space-y-4 mt-4">
            {[
              {
                fruit: "苹果",
                image: "/images/apple.jpg",
                content:
                  "苹果最好存放在冰箱的果蔬区，温度保持在0-4℃，可以保存1-2个月。避免与其他水果放在一起，因为苹果会释放乙烯加速其他水果成熟。",
              },
              {
                fruit: "香蕉",
                image: "/images/banana.jpg",
                content: "未成熟的香蕉应在室温下存放至成熟，成熟后可放入冰箱延长保存时间，但香蕉皮会变黑，不影响食用。",
              },
              {
                fruit: "柑橘",
                image: "/images/orange.jpg",
                content:
                  "柑橘类水果可在室温下保存1周左右，放入冰箱可延长至2-3周。存放时保持干燥，避免堆叠过多造成压伤。",
              },
            ].map((item, index) => (
              <Card key={index}>
                <CardContent className="p-4 flex gap-3">
                  <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
                    <Image src={item.image || "/placeholder.svg"} alt={item.fruit} fill className="object-cover" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm mb-1">{item.fruit}的保存方法</h3>
                    <p className="text-xs text-muted-foreground">{item.content}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>

      <BottomNavigation />
    </main>
  )
}
