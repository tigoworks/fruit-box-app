"use client"

import { useState } from "react"
import { Palette } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Image from "next/image"

export default function CustomizationBanner() {
  const [selectedFruits, setSelectedFruits] = useState<string[]>([])
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null)

  const fruits = [
    { id: "apple", name: "苹果", image: "/images/apple.jpg" },
    { id: "orange", name: "橙子", image: "/images/orange.jpg" },
    { id: "grape", name: "葡萄", image: "/images/grape.jpg" },
    { id: "strawberry", name: "草莓", image: "/images/strawberry.jpg" },
    { id: "kiwi", name: "猕猴桃", image: "/images/kiwi.jpg" },
    { id: "mango", name: "芒果", image: "/images/mango.jpg" },
  ]

  const packages = [
    { id: "classic", name: "经典礼盒", image: "/images/package-classic.jpg" },
    { id: "premium", name: "高级礼盒", image: "/images/package-premium.jpg" },
    { id: "luxury", name: "豪华礼盒", image: "/images/package-luxury.jpg" },
  ]

  const toggleFruit = (id: string) => {
    if (selectedFruits.includes(id)) {
      setSelectedFruits(selectedFruits.filter((fruitId) => fruitId !== id))
    } else {
      if (selectedFruits.length < 6) {
        setSelectedFruits([...selectedFruits, id])
      }
    }
  }

  return (
    <div className="mb-6 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg p-4">
      <div className="flex items-center mb-3">
        <Palette className="w-5 h-5 mr-2 text-orange-500" />
        <h2 className="text-lg font-medium">个性化定制</h2>
      </div>
      <p className="text-sm text-muted-foreground mb-3">创建您的专属水果礼盒，自由选择水果和包装</p>

      <Dialog>
        <DialogTrigger asChild>
          <Button className="w-full bg-orange-500 hover:bg-orange-600">开始定制</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>定制您的水果礼盒</DialogTitle>
            <DialogDescription>选择您喜欢的水果和包装，创建专属礼盒</DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="fruits" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="fruits">选择水果</TabsTrigger>
              <TabsTrigger value="package">选择包装</TabsTrigger>
            </TabsList>

            <TabsContent value="fruits" className="space-y-4">
              <div className="text-sm text-muted-foreground mb-2">请选择2-6种水果 ({selectedFruits.length}/6)</div>
              <div className="grid grid-cols-3 gap-2">
                {fruits.map((fruit) => (
                  <div
                    key={fruit.id}
                    className={`relative cursor-pointer rounded-md overflow-hidden border-2 ${
                      selectedFruits.includes(fruit.id) ? "border-orange-500" : "border-transparent"
                    }`}
                    onClick={() => toggleFruit(fruit.id)}
                  >
                    <div className="relative h-20 w-full">
                      <Image src={fruit.image || "/placeholder.svg"} alt={fruit.name} fill className="object-cover" />
                    </div>
                    <div className="p-1 text-center text-xs">{fruit.name}</div>
                    {selectedFruits.includes(fruit.id) && (
                      <div className="absolute top-1 right-1 w-4 h-4 bg-orange-500 rounded-full flex items-center justify-center">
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
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="package">
              <div className="grid gap-2">
                {packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className={`flex items-center gap-3 p-2 cursor-pointer rounded-md ${
                      selectedPackage === pkg.id ? "bg-orange-50 border border-orange-200" : "bg-muted/30"
                    }`}
                    onClick={() => setSelectedPackage(pkg.id)}
                  >
                    <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
                      <Image src={pkg.image || "/placeholder.svg"} alt={pkg.name} fill className="object-cover" />
                    </div>
                    <div>
                      <h3 className="font-medium text-sm">{pkg.name}</h3>
                      <p className="text-xs text-muted-foreground">
                        {pkg.id === "classic" && "简约设计，环保材质"}
                        {pkg.id === "premium" && "精美设计，赠送贺卡"}
                        {pkg.id === "luxury" && "高档材质，赠送刀叉套装"}
                      </p>
                    </div>
                    {selectedPackage === pkg.id && (
                      <div className="ml-auto w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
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
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          <DialogFooter>
            <Button
              className="w-full bg-orange-500 hover:bg-orange-600"
              disabled={selectedFruits.length < 2 || !selectedPackage}
            >
              完成定制
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
