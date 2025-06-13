"use client"

import { Sparkles, Award, FileText, User, Gift } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export default function BottomNavigation() {
  const pathname = usePathname()

  const navItems = [
    {
      name: "推荐",
      href: "/",
      icon: Sparkles,
      active: pathname === "/",
    },
    {
      name: "榜单",
      href: "/rankings",
      icon: Award,
      active: pathname === "/rankings",
    },
    {
      name: "订阅",
      href: "/subscription",
      icon: Gift,
      active: pathname === "/subscription",
    },
    {
      name: "素材",
      href: "/materials",
      icon: FileText,
      active: pathname === "/materials",
    },
    {
      name: "我的",
      href: "/profile",
      icon: User,
      active: pathname === "/profile",
    },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 border-t bg-background">
      <nav className="flex justify-around">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex flex-col items-center py-2 px-2",
              item.active ? "text-orange-500" : "text-muted-foreground",
            )}
          >
            <item.icon className="h-5 w-5" />
            <span className="text-xs mt-1">{item.name}</span>
          </Link>
        ))}
      </nav>
    </div>
  )
}
