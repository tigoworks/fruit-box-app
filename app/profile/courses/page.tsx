"use client"

import { useState } from "react"
import { ArrowLeft, Search, Play, Clock, Award, BookOpen, ChevronRight, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

// Mock courses data
const courses = {
  inProgress: [
    {
      id: "course-1",
      title: "水果店经营管理实战课程",
      instructor: "李教授",
      progress: 45,
      totalLessons: 12,
      completedLessons: 5,
      image: "/images/course-1.jpg",
      lastWatched: "第5课：客户管理与维护",
      tags: ["经营管理", "实战"],
    },
    {
      id: "course-2",
      title: "水果礼盒包装设计与陈列",
      instructor: "王设计师",
      progress: 30,
      totalLessons: 8,
      completedLessons: 2,
      image: "/images/course-2.jpg",
      lastWatched: "第2课：礼盒色彩搭配原理",
      tags: ["设计", "陈列"],
    },
  ],
  completed: [
    {
      id: "course-3",
      title: "水果保鲜技术与存储方法",
      instructor: "张教授",
      progress: 100,
      totalLessons: 6,
      completedLessons: 6,
      image: "/images/course-3.jpg",
      completionDate: "2023-05-20",
      tags: ["保鲜", "技术"],
      hasCertificate: true,
    },
  ],
  recommended: [
    {
      id: "course-4",
      title: "水果电商运营与推广",
      instructor: "刘讲师",
      duration: "4小时30分钟",
      lessons: 10,
      image: "/images/course-4.jpg",
      price: 199,
      originalPrice: 299,
      tags: ["电商", "营销"],
      students: 1280,
      rating: 4.8,
    },
    {
      id: "course-5",
      title: "进口水果采购与供应链管理",
      instructor: "陈老师",
      duration: "6小时15分钟",
      lessons: 15,
      image: "/images/course-5.jpg",
      price: 299,
      originalPrice: 399,
      tags: ["采购", "供应链"],
      students: 860,
      rating: 4.7,
    },
    {
      id: "course-6",
      title: "水果行业市场分析与趋势预测",
      instructor: "赵分析师",
      duration: "3小时45分钟",
      lessons: 8,
      image: "/images/course-6.jpg",
      price: 149,
      originalPrice: 199,
      tags: ["市场", "趋势"],
      students: 720,
      rating: 4.6,
    },
  ],
}

export default function CoursesPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("inProgress")
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <main className="pb-16">
      {/* Header */}
      <header className="p-4 border-b sticky top-0 bg-white z-10 flex items-center">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-medium flex-1 text-center">我的课程</h1>
      </header>

      {/* Search */}
      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="搜索课程..."
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Course Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full grid grid-cols-3">
          <TabsTrigger value="inProgress">学习中</TabsTrigger>
          <TabsTrigger value="completed">已完成</TabsTrigger>
          <TabsTrigger value="recommended">推荐</TabsTrigger>
        </TabsList>

        <TabsContent value="inProgress" className="mt-4 px-4">
          {courses.inProgress.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="relative w-24 h-24 mb-4">
                <Image src="/images/empty-courses.png" alt="暂无课程" fill />
              </div>
              <p className="text-muted-foreground mb-6">您还没有学习中的课程</p>
              <Button onClick={() => setActiveTab("recommended")}>去选课</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {courses.inProgress.map((course) => (
                <Link href={`/profile/courses/${course.id}`} key={course.id}>
                  <div className="bg-muted/20 rounded-lg p-3">
                    <div className="flex gap-3">
                      <div className="relative w-20 h-20 rounded-md overflow-hidden flex-shrink-0">
                        <Image
                          src={course.image || "/placeholder.svg"}
                          alt={course.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                          <Play className="h-8 w-8 text-white" fill="white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium line-clamp-1">{course.title}</h3>
                        <div className="flex items-center text-xs text-muted-foreground mt-1">
                          <span>{course.instructor}</span>
                          <span className="mx-1">•</span>
                          <span>
                            {course.completedLessons}/{course.totalLessons}课时
                          </span>
                        </div>
                        <div className="mt-2">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span>学习进度</span>
                            <span className="text-orange-500">{course.progress}%</span>
                          </div>
                          <Progress value={course.progress} className="h-1.5" />
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 pt-2 border-t flex items-center justify-between">
                      <div className="flex items-center text-xs">
                        <Clock className="h-3 w-3 mr-1 text-muted-foreground" />
                        <span className="text-muted-foreground">上次学习: {course.lastWatched}</span>
                      </div>
                      <Button size="sm" variant="ghost" className="h-6 text-xs">
                        继续学习
                      </Button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="completed" className="mt-4 px-4">
          {courses.completed.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="relative w-24 h-24 mb-4">
                <Image src="/images/empty-courses.png" alt="暂无课程" fill />
              </div>
              <p className="text-muted-foreground mb-6">您还没有完成的课程</p>
              <Button onClick={() => setActiveTab("inProgress")}>去学习</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {courses.completed.map((course) => (
                <Link href={`/profile/courses/${course.id}`} key={course.id}>
                  <div className="bg-muted/20 rounded-lg p-3">
                    <div className="flex gap-3">
                      <div className="relative w-20 h-20 rounded-md overflow-hidden flex-shrink-0">
                        <Image
                          src={course.image || "/placeholder.svg"}
                          alt={course.title}
                          fill
                          className="object-cover"
                        />
                        {course.hasCertificate && (
                          <div className="absolute top-0 right-0 bg-green-500 text-white text-[10px] px-1 py-0.5">
                            已获证书
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium line-clamp-1">{course.title}</h3>
                        <div className="flex items-center text-xs text-muted-foreground mt-1">
                          <span>{course.instructor}</span>
                          <span className="mx-1">•</span>
                          <span>
                            {course.completedLessons}/{course.totalLessons}课时
                          </span>
                        </div>
                        <div className="mt-2">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span>学习进度</span>
                            <span className="text-green-500">{course.progress}%</span>
                          </div>
                          <Progress value={course.progress} className="h-1.5 bg-green-100" />
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 pt-2 border-t flex items-center justify-between">
                      <div className="flex items-center text-xs">
                        <Award className="h-3 w-3 mr-1 text-muted-foreground" />
                        <span className="text-muted-foreground">完成日期: {course.completionDate}</span>
                      </div>
                      <div className="flex gap-2">
                        {course.hasCertificate && (
                          <Button size="sm" variant="outline" className="h-6 text-xs">
                            查看证书
                          </Button>
                        )}
                        <Button size="sm" variant="ghost" className="h-6 text-xs">
                          再学一遍
                        </Button>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="recommended" className="mt-4 px-4">
          <div className="space-y-4">
            {courses.recommended.map((course) => (
              <Link href={`/profile/courses/${course.id}`} key={course.id}>
                <div className="bg-muted/20 rounded-lg p-3">
                  <div className="flex gap-3">
                    <div className="relative w-20 h-20 rounded-md overflow-hidden flex-shrink-0">
                      <Image
                        src={course.image || "/placeholder.svg"}
                        alt={course.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium line-clamp-1">{course.title}</h3>
                      <div className="flex items-center text-xs text-muted-foreground mt-1">
                        <span>{course.instructor}</span>
                        <span className="mx-1">•</span>
                        <span>{course.lessons}课时</span>
                        <span className="mx-1">•</span>
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {course.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="text-[10px] h-4 bg-orange-50 text-orange-700 border-orange-200"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <div className="flex items-center">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          <span className="text-xs ml-0.5">{course.rating}</span>
                          <span className="text-xs text-muted-foreground ml-1">({course.students}人学习)</span>
                        </div>
                        <div className="flex items-center">
                          <span className="text-xs font-medium text-red-500">¥{course.price}</span>
                          {course.originalPrice > course.price && (
                            <span className="text-xs text-muted-foreground line-through ml-1">
                              ¥{course.originalPrice}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}

            <Button className="w-full" variant="outline">
              查看更多课程
            </Button>
          </div>
        </TabsContent>
      </Tabs>

      {/* Course Categories */}
      <div className="px-4 mt-6">
        <h2 className="text-lg font-medium mb-3">课程分类</h2>
        <div className="grid grid-cols-2 gap-3">
          {[
            { name: "经营管理", icon: "📊", color: "bg-blue-50", count: 24 },
            { name: "营销推广", icon: "📱", color: "bg-green-50", count: 18 },
            { name: "产品设计", icon: "🎨", color: "bg-purple-50", count: 12 },
            { name: "供应链", icon: "🚚", color: "bg-orange-50", count: 15 },
            { name: "客户服务", icon: "👥", color: "bg-pink-50", count: 9 },
            { name: "行业趋势", icon: "📈", color: "bg-yellow-50", count: 7 },
          ].map((category) => (
            <Link href={`/profile/courses/category/${category.name}`} key={category.name}>
              <div className="flex items-center p-3 bg-muted/20 rounded-lg">
                <div
                  className={`w-10 h-10 rounded-full ${category.color} flex items-center justify-center text-xl mr-3`}
                >
                  {category.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-sm">{category.name}</h3>
                  <p className="text-xs text-muted-foreground">{category.count}门课程</p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Learning Path */}
      <div className="px-4 mt-6 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-medium">学习路径</h2>
          <Link href="/profile/courses/paths" className="text-sm text-muted-foreground">
            全部
          </Link>
        </div>
        <div className="space-y-3">
          {[
            {
              name: "水果店创业全流程",
              description: "从选址、装修到运营的完整指南",
              courses: 8,
              duration: "32小时",
              image: "/images/learning-path-1.jpg",
            },
            {
              name: "水果礼盒设计专家",
              description: "成为礼盒设计与包装专家",
              courses: 6,
              duration: "24小时",
              image: "/images/learning-path-2.jpg",
            },
          ].map((path) => (
            <Link href={`/profile/courses/paths/${path.name}`} key={path.name}>
              <div className="relative w-full h-32 rounded-lg overflow-hidden">
                <Image src={path.image || "/placeholder.svg"} alt={path.name} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex flex-col justify-end p-3">
                  <h3 className="font-medium text-white">{path.name}</h3>
                  <p className="text-xs text-white/80 mt-1">{path.description}</p>
                  <div className="flex items-center mt-1">
                    <BookOpen className="h-3 w-3 text-white/80" />
                    <span className="text-xs text-white/80 ml-1">{path.courses}门课程</span>
                    <span className="text-xs text-white/80 mx-1">•</span>
                    <Clock className="h-3 w-3 text-white/80" />
                    <span className="text-xs text-white/80 ml-1">{path.duration}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
