"use client"

import { useState } from "react"
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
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

// Mock cart data - in a real app this would come from a state management solution
const initialCartItems = [
  {
    id: "premium-box",
    name: "高端精选水果礼盒",
    price: 398,
    quantity: 1,
    image: "/images/premium-box.jpg",
    stock: 50,
    selected: true,
  },
  {
    id: "berries-box",
    name: "浆果鲜果礼盒",
    price: 258,
    quantity: 1,
    image: "/images/berries-box.jpg",
    stock: 30,
    selected: true,
  },
]

export default function CartPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [cartItems, setCartItems] = useState(initialCartItems)
  const [allSelected, setAllSelected] = useState(true)

  const handleSelectAll = (checked: boolean) => {
    setAllSelected(checked)
    setCartItems(cartItems.map((item) => ({ ...item, selected: checked })))
  }

  const handleSelectItem = (id: string, checked: boolean) => {
    const newCartItems = cartItems.map((item) => (item.id === id ? { ...item, selected: checked } : item))
    setCartItems(newCartItems)
    setAllSelected(newCartItems.every((item) => item.selected))
  }

  const handleQuantityChange = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return
    const item = cartItems.find((item) => item.id === id)
    if (item && newQuantity > item.stock) return

    setCartItems(cartItems.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
  }

  const handleRemoveItem = (id: string) => {
    setCartItems(cartItems.filter((item) => item.id !== id))
    toast({
      title: "已移除商品",
      description: "商品已从购物车中移除",
    })
  }

  const handleClearCart = () => {
    setCartItems([])
    toast({
      title: "购物车已清空",
      description: "所有商品已从购物车中移除",
    })
  }

  const selectedItems = cartItems.filter((item) => item.selected)
  const totalPrice = selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalQuantity = selectedItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <main className="pb-24">
      {/* Header */}
      <header className="p-4 border-b sticky top-0 bg-white z-10 flex items-center">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-medium flex-1 text-center">购物车</h1>
        {cartItems.length > 0 && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="sm">
                清空
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>确认清空购物车？</AlertDialogTitle>
                <AlertDialogDescription>此操作将移除购物车中的所有商品，无法撤销。</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>取消</AlertDialogCancel>
                <AlertDialogAction onClick={handleClearCart}>确认清空</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </header>

      {/* Empty Cart */}
      {cartItems.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="relative w-24 h-24 mb-4">
            <Image src="/images/empty-cart.png" alt="空购物车" fill />
          </div>
          <p className="text-muted-foreground mb-6">购物车还是空的，去挑选喜欢的商品吧</p>
          <Button onClick={() => router.push("/")}>去购物</Button>
        </div>
      )}

      {/* Cart Items */}
      {cartItems.length > 0 && (
        <div className="p-4">
          <div className="flex items-center mb-4">
            <Checkbox id="select-all" checked={allSelected} onCheckedChange={handleSelectAll} />
            <label htmlFor="select-all" className="text-sm font-medium ml-2">
              全选
            </label>
          </div>

          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-3 bg-muted/20 p-3 rounded-lg">
                <Checkbox
                  id={`select-${item.id}`}
                  checked={item.selected}
                  onCheckedChange={(checked) => handleSelectItem(item.id, !!checked)}
                />
                <Link
                  href={`/product/${item.id}`}
                  className="relative w-20 h-20 rounded-md overflow-hidden flex-shrink-0"
                >
                  <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link href={`/product/${item.id}`} className="font-medium text-sm line-clamp-2">
                    {item.name}
                  </Link>
                  <div className="flex items-center justify-between mt-2">
                    <div className="text-red-500 font-medium">¥{item.price}</div>
                    <div className="flex items-center">
                      <Button
                        size="icon"
                        variant="outline"
                        className="h-7 w-7 rounded-l-md rounded-r-none"
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <div className="h-7 px-3 flex items-center justify-center border-y text-sm">{item.quantity}</div>
                      <Button
                        size="icon"
                        variant="outline"
                        className="h-7 w-7 rounded-r-md rounded-l-none"
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        disabled={item.quantity >= item.stock}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="flex-shrink-0 text-muted-foreground"
                  onClick={() => handleRemoveItem(item.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommended Products */}
      {cartItems.length > 0 && (
        <div className="p-4 mt-4">
          <h3 className="text-lg font-medium mb-3">猜你喜欢</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              {
                id: "tropical-box",
                name: "热带水果礼盒",
                price: 198,
                image: "/images/tropical-box.jpg",
              },
              {
                id: "citrus-box",
                name: "鲜橙柑橘礼盒",
                price: 168,
                image: "/images/citrus-box.jpg",
              },
            ].map((item) => (
              <Link href={`/product/${item.id}`} key={item.id} className="block">
                <div className="relative w-full h-32 rounded-md overflow-hidden mb-2">
                  <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                </div>
                <h4 className="text-sm font-medium line-clamp-1">{item.name}</h4>
                <p className="text-sm text-red-500">¥{item.price}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Action Bar */}
      {cartItems.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-3 flex items-center justify-between z-10">
          <div>
            <div className="flex items-center">
              <span className="text-sm">合计：</span>
              <span className="text-lg font-bold text-red-500 ml-1">¥{totalPrice}</span>
            </div>
            <div className="text-xs text-muted-foreground">已选 {totalQuantity} 件商品</div>
          </div>
          <Button
            className="bg-orange-500 hover:bg-orange-600"
            disabled={selectedItems.length === 0}
            onClick={() => router.push("/checkout")}
          >
            去结算({totalQuantity})
          </Button>
        </div>
      )}
    </main>
  )
}
