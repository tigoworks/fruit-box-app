"use client"

import { useState } from "react"
import { ArrowLeft, Trash2 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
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

// Mock favorites data
const favorites = {
  products: [
    {
      id: "premium-box",
      name: "高端精选水果礼盒",
      description: "精选8种进口优质水果",
      price: 398,
      image: "/images/premium-box.jpg",
      date: "2023-06-15",
    },
    {
      id: "berries-box",
      name: "浆果鲜果礼盒",
      description: "草莓蓝莓覆盆子组合",
      price: 258,
      image: "/images/berries-box.jpg",
      date: "2023-06-12",
    },
    {
      id: "tropical-box",
      name: "热带水果礼盒",
      description: "芒果、菠萝、火龙果",
      price: 198,
      image: "/images/tropical-box.jpg",
      date: "2023-06-10",
    },
  ],
  materials: [
    {
      id: "packaging-1",
      name: "高档水果礼盒设计",
      description: "适合商务送礼场合",
      image: "/images/packaging-1.jpg",
      type: "包装",
      date: "2023-06-14",
    },
    {
      id: "poster-1",
      name: "夏日水果促销海报",
      description: "清新夏日风格",
      image: "/images/poster-1.jpg",
      type: "海报",
      date: "2023-06-11",
    },
    {
      id: "copywriting-1",
      name: "端午节水果礼盒促销文案",
      description: "节日促销必备",
      image: "/images/news-2.jpg",
      type: "文案",
      date: "2023-06-08",
    },
  ],
  courses: [
    {
      id: "course-1",
      name: "水果店经营管理实战课程",
      instructor: "李教授",
      image: "/images/course-1.jpg",
      date: "2023-06-13",
    },
    {
      id: "course-4",
      name: "水果电商运营与推广",
      instructor: "刘讲师",
      image: "/images/course-4.jpg",
      date: "2023-06-09",
    },
  ],
}

export default function FavoritesPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("products")
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [isEditing, setIsEditing] = useState(false)

  const handleToggleSelect = (id: string) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter((item) => item !== id))
    } else {
      setSelectedItems([...selectedItems, id])
    }
  }

  const handleSelectAll = () => {
    const currentTabItems = favorites[activeTab as keyof typeof favorites]
    if (selectedItems.length === currentTabItems.length) {
      setSelectedItems([])
    } else {
      setSelectedItems(currentTabItems.map((item) => item.id))
    }
  }

  const handleRemoveFavorite = (id: string) => {
    toast({
      title: "已移除收藏",
      description: "该项目已从收藏夹中移除",
    })
  }

  const handleBatchRemove = () => {
    toast({
      title: "批量移除成功",
      description: `已移除 ${selectedItems.length} 个收藏项目`,
    })
    setSelectedItems([])
    setIsEditing(false)
  }

  const handleAddToCart = (id: string) => {
    toast({
      title: "已加入购物车",
      description: "商品已成功加入购物车",
    })
  }

  return (
    <main className="pb-16">
      {/* Header */}
      <header className="p-4 border-b sticky top-0 bg-white z-10 flex items-center justify-between">
        <div className="flex items-center">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-medium ml-2">我的收藏</h1>
        </div>
        <Button variant="ghost" size="sm" onClick={() => setIsEditing(!isEditing)}>
          {isEditing ? "完成" : "编辑"}
        </Button>
      </header>

      {/* Favorites Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full grid grid-cols-3">
          <TabsTrigger value="products">商品</TabsTrigger>
          <TabsTrigger value="materials">素材</TabsTrigger>
          <TabsTrigger value="courses">课程</TabsTrigger>
        </TabsList>

        {isEditing && (
          <div className="flex items-center justify-between px-4 py-2 bg-muted/20">
            <div className="flex items-center">
              <Button variant="ghost" size="sm" onClick={handleSelectAll}>
                {selectedItems.length === favorites[activeTab as keyof typeof favorites].length ? "取消全选" : "全选"}
              </Button>
              <span className="text-sm ml-2">
                已选择 {selectedItems.length}/{favorites[activeTab as keyof typeof favorites].length}
              </span>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" size="sm" disabled={selectedItems.length === 0}>
                  删除
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>确认删除</AlertDialogTitle>
                  <AlertDialogDescription>
                    确定要删除选中的 {selectedItems.length} 个收藏项目吗？此操作无法撤销。
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>取消</AlertDialogCancel>
                  <AlertDialogAction onClick={handleBatchRemove}>确认删除</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        )}

        <TabsContent value="products" className="mt-4 px-4">
          {favorites.products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="relative w-24 h-24 mb-4">
                <Image src="/images/empty-favorites.png" alt="暂无收藏" fill />
              </div>
              <p className="text-muted-foreground mb-6">您还没有收藏任何商品</p>
              <Button onClick={() => router.push("/")}>去购物</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {favorites.products.map((product) => (
                <div key={product.id} className="bg-muted/20 rounded-lg p-3">
                  <div className="flex gap-3">
                    {isEditing && (
                      <div className="flex items-center justify-center">
                        <div
                          className={`w-5 h-5 rounded-full border ${
                            selectedItems.includes(product.id) ? "bg-orange-500 border-orange-500" : "border-gray-300"
                          } flex items-center justify-center`}
                          onClick={() => handleToggleSelect(product.id)}
                        >
                          {selectedItems.includes(product.id) && (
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
                    <Link
                      href={`/product/${product.id}`}
                      className="relative w-20 h-20 rounded-md overflow-hidden flex-shrink-0"
                    >
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </Link>
                    <div className="flex-1">
                      <Link href={`/product/${product.id}`}>
                        <h3 className="font-medium line-clamp-1">{product.name}</h3>
                        <p className="text-xs text-muted-foreground mt-1">{product.description}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-sm font-medium text-red-500">¥{product.price}</span>
                          <span className="text-xs text-muted-foreground">收藏于 {product.date}</span>
                        </div>
                      </Link>
                    </div>
                    {!isEditing && (
                      <div className="flex flex-col gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-muted-foreground"
                          onClick={() => handleRemoveFavorite(product.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-orange-500"
                          onClick={() => handleAddToCart(product.id)}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <circle cx="8" cy="21" r="1" />
                            <circle cx="19" cy="21" r="1" />
                            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                          </svg>
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="materials" className="mt-4 px-4">
          {favorites.materials.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="relative w-24 h-24 mb-4">
                <Image src="/images/empty-favorites.png" alt="暂无收藏" fill />
              </div>
              <p className="text-muted-foreground mb-6">您还没有收藏任何素材</p>
              <Button onClick={() => router.push("/materials")}>去浏览素材</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {favorites.materials.map((material) => (
                <div key={material.id} className="bg-muted/20 rounded-lg p-3">
                  <div className="flex gap-3">
                    {isEditing && (
                      <div className="flex items-center justify-center">
                        <div
                          className={`w-5 h-5 rounded-full border ${
                            selectedItems.includes(material.id) ? "bg-orange-500 border-orange-500" : "border-gray-300"
                          } flex items-center justify-center`}
                          onClick={() => handleToggleSelect(material.id)}
                        >
                          {selectedItems.includes(material.id) && (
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
                    <Link
                      href={`/materials/${material.type}/${material.id}`}
                      className="relative w-20 h-20 rounded-md overflow-hidden flex-shrink-0"
                    >
                      <Image
                        src={material.image || "/placeholder.svg"}
                        alt={material.name}
                        fill
                        className="object-cover"
                      />
                    </Link>
                    <div className="flex-1">
                      <Link href={`/materials/${material.type}/${material.id}`}>
                        <h3 className="font-medium line-clamp-1">{material.name}</h3>
                        <p className="text-xs text-muted-foreground mt-1">{material.description}</p>
                        <div className="flex items-center justify-between mt-2">
                          <Badge
                            variant="outline"
                            className={`
                              ${
                                material.type === "包装"
                                  ? "bg-green-50 text-green-700 border-green-200"
                                  : material.type === "海报"
                                    ? "bg-orange-50 text-orange-700 border-orange-200"
                                    : "bg-red-50 text-red-700 border-red-200"
                              }
                            `}
                          >
                            {material.type}
                          </Badge>
                          <span className="text-xs text-muted-foreground">收藏于 {material.date}</span>
                        </div>
                      </Link>
                    </div>
                    {!isEditing && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-muted-foreground"
                        onClick={() => handleRemoveFavorite(material.id)}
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

        <TabsContent value="courses" className="mt-4 px-4">
          {favorites.courses.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="relative w-24 h-24 mb-4">
                <Image src="/images/empty-favorites.png" alt="暂无收藏" fill />
              </div>
              <p className="text-muted-foreground mb-6">您还没有收藏任何课程</p>
              <Button onClick={() => router.push("/profile/courses")}>去浏览课程</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {favorites.courses.map((course) => (
                <div key={course.id} className="bg-muted/20 rounded-lg p-3">
                  <div className="flex gap-3">
                    {isEditing && (
                      <div className="flex items-center justify-center">
                        <div
                          className={`w-5 h-5 rounded-full border ${
                            selectedItems.includes(course.id) ? "bg-orange-500 border-orange-500" : "border-gray-300"
                          } flex items-center justify-center`}
                          onClick={() => handleToggleSelect(course.id)}
                        >
                          {selectedItems.includes(course.id) && (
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
                    <Link
                      href={`/profile/courses/${course.id}`}
                      className="relative w-20 h-20 rounded-md overflow-hidden flex-shrink-0"
                    >
                      <Image src={course.image || "/placeholder.svg"} alt={course.name} fill className="object-cover" />
                    </Link>
                    <div className="flex-1">
                      <Link href={`/profile/courses/${course.id}`}>
                        <h3 className="font-medium line-clamp-1">{course.name}</h3>
                        <p className="text-xs text-muted-foreground mt-1">讲师: {course.instructor}</p>
                        <div className="flex items-center justify-between mt-2">
                          <Button variant="outline" size="sm" className="h-7 text-xs">
                            查看详情
                          </Button>
                          <span className="text-xs text-muted-foreground">收藏于 {course.date}</span>
                        </div>
                      </Link>
                    </div>
                    {!isEditing && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-muted-foreground"
                        onClick={() => handleRemoveFavorite(course.id)}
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
