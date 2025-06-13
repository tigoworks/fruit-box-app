"use client"

// Mock course data
const coursesData = {
  "course-1": {
    id: "course-1",
    title: "水果店经营管理实战课程",
    instructor: {
      name: "李教授",
      title: "资深零售管理专家",
      avatar: "/images/instructor-1.jpg",
      description: "20年水果零售行业经验，曾任多家连锁水果店运营总监",
    },
    progress: 45,
    totalLessons: 12,
    completedLessons: 5,
    image: "/images/course-1.jpg",
    lastWatched: "第5课：客户管理与维护",
    tags: ["经营管理", "实战"],
    duration: "10小时30分钟",
    students: 1560,
    rating: 4.9,
    description:
      "本课程从水果店的选址、装修、采购、定价、销售、客户管理等方面，全方位讲解水果店的经营管理技巧。通过实战案例分析，帮助学员掌握水果店经营的核心要点，提升经营效率和盈利能力。",
    whatYouWillLearn: [
      "如何选择水果店的最佳位置",
      "水果店装修设计与陈列技巧",
      "水果采购渠道与质量控制",
      "科学定价策略与促销方案",
      "客户管理与会员体系建设",
      "员工培训与团队管理",
    ],
    lessons: [
      {
        id: 1,
        title: "水果店经营概述",
        duration: "45分钟",
        isCompleted: true,
      },
      {
        id: 2,
        title: "选址与店面设计",
        duration: "60分钟",
        isCompleted: true,
      },
      {
        id: 3,
        title: "水果采购与供应链管理",
        duration: "75分钟",
        isCompleted: true,
      },
      {
        id: 4,
        title: "定价策略与促销方案",
        duration: "60分钟",
        isCompleted: true,
      },
      {
        id: 5,
        title: "客户管理与维护",
        duration: "50分钟",
        isCompleted: true,
      },
      {
        id: 6,
        title: "员工培训与管理",
        duration: "55分钟",
        isCompleted: false,
      },
      {
        id: 7,
        title: "库存管理与损耗控制",
        duration: "65分钟",
        isCompleted: false,
      },
      {
        id: 8,
        title: "财务管理与成本控制",
        duration: "70分钟",
        isCompleted: false,
      },
      {
        id: 9,
        title: "营销推广与品牌建设",
        duration: "60分钟",
        isCompleted: false,
      },
      {
        id: 10,
        title: "线上线下融合经营",
        duration: "55分钟",
        isCompleted: false,
      },
      {
        id: 11,
        title: "危机管理与应对策略",
        duration: "50分钟",
        isCompleted: false,
      },
      {
        id: 12,
        title: "未来发展与创新",
        duration: "45分钟",
        isCompleted: false,
      },
    ],
    reviews: [
      {
        id: 1,
        user: "王先生",
        avatar: "/images/avatar-1.jpg",
        rating: 5,
        date: "2023-05-20",
        content: "非常实用的课程，我按照课程内容调整了店面陈列和会员体系，客流量明显增加。",
      },
      {
        id: 2,
        user: "张女士",
        avatar: "/images/avatar-2.jpg",
        rating: 5,
        date: "2023-05-15",
        content: "李教授的讲解非常清晰，案例丰富，对我的水果店经营帮助很大。",
      },
      {
        id: 3,
        user: "刘先生",
        avatar: "/images/avatar-3.jpg",
        rating: 4,
        date: "2023-05-10",
        content: "内容很全面，但希望能有更多的实操演示。总体来说很满意。",
      },
    ],
  },
  "course-2": {
    id: "course-2",
    title: "水果礼盒包装设计与陈列",
    instructor: {
      name: "王设计师",
      title: "包装设计专家",
      avatar: "/images/instructor-2.jpg",
      description: "10年包装设计经验，专注于水果礼盒包装设计",
    },
    progress: 0,
    totalLessons: 8,
    completedLessons: 0,
    image: "/images/course-2.jpg",
    lastWatched: null,
    tags: ["包装设计", "创意"],
    duration: "6小时15分钟",
    students: 892,
    rating: 4.7,
    description: "学习如何设计吸引人的水果礼盒包装，提升产品价值和市场竞争力。",
    whatYouWillLearn: [
      "包装设计基础理论",
      "色彩搭配与视觉效果",
      "材料选择与成本控制",
      "品牌识别与logo设计",
    ],
    lessons: [
      {
        id: 1,
        title: "包装设计基础概念",
        duration: "45分钟",
        isCompleted: false,
      },
      {
        id: 2,
        title: "色彩心理学在包装中的应用",
        duration: "50分钟",
        isCompleted: false,
      },
    ],
    reviews: []
  }
}

export default function CourseDetail() {
  return (
    <div className="pb-16">
      <div className="p-4">
        <h1>课程详情</h1>
      </div>
    </div>
  )
}
