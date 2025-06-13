"use client"

import type React from "react"

import { useState } from "react"
import { ArrowLeft, Camera } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"

export default function EditProfilePage() {
  const router = useRouter()
  const { toast } = useToast()
  const [avatar, setAvatar] = useState("/images/avatar.jpg")
  const [formData, setFormData] = useState({
    nickname: "张小果",
    gender: "female",
    birthday: "1990-01-01",
    phone: "13800138000",
    email: "example@mail.com",
    address: "北京市朝阳区建国路88号",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleGenderChange = (value: string) => {
    setFormData((prev) => ({ ...prev, gender: value }))
  }

  const handleAvatarChange = () => {
    // In a real app, this would open a file picker
    toast({
      title: "头像上传功能",
      description: "在实际应用中，这里会打开文件选择器",
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: "保存成功",
      description: "个人资料已更新",
    })
    router.back()
  }

  return (
    <main className="pb-20">
      {/* Header */}
      <header className="p-4 border-b sticky top-0 bg-white z-10 flex items-center justify-between">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-medium">编辑资料</h1>
        <div className="w-8"></div>
      </header>

      <form onSubmit={handleSubmit} className="p-4 space-y-6">
        {/* Avatar */}
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="relative h-24 w-24 rounded-full overflow-hidden">
              <Image src={avatar || "/placeholder.svg"} alt="Avatar" fill className="object-cover" />
            </div>
            <Button
              type="button"
              size="icon"
              className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-orange-500 hover:bg-orange-600"
              onClick={handleAvatarChange}
            >
              <Camera className="h-4 w-4 text-white" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-2">点击更换头像</p>
        </div>

        <Separator />

        {/* Basic Info */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nickname">昵称</Label>
            <Input
              id="nickname"
              name="nickname"
              value={formData.nickname}
              onChange={handleChange}
              placeholder="请输入昵称"
            />
          </div>

          <div className="space-y-2">
            <Label>性别</Label>
            <RadioGroup value={formData.gender} onValueChange={handleGenderChange} className="flex space-x-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="male" id="male" />
                <Label htmlFor="male">男</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="female" id="female" />
                <Label htmlFor="female">女</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="other" id="other" />
                <Label htmlFor="other">其他</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="birthday">生日</Label>
            <Input
              id="birthday"
              name="birthday"
              type="date"
              value={formData.birthday}
              onChange={handleChange}
              placeholder="请选择生日"
            />
          </div>
        </div>

        <Separator />

        {/* Contact Info */}
        <div className="space-y-4">
          <h2 className="text-lg font-medium">联系方式</h2>

          <div className="space-y-2">
            <Label htmlFor="phone">手机号</Label>
            <Input
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="请输入手机号"
              type="tel"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">邮箱</Label>
            <Input
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="请输入邮箱"
              type="email"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">地址</Label>
            <Input
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="请输入地址"
            />
          </div>
        </div>

        <Button type="submit" className="w-full">
          保存
        </Button>
      </form>
    </main>
  )
}
