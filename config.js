// 个人名片配置文件
// 修改这个文件来自定义你的个人信息

const PERSONAL_CONFIG = {
    // 基本信息
    basic: {
        name: "苏轲",
        title: "售前工程师",
        company: "联通数字科技有限公司",
        avatar: "./images/avatar.jpg"
    },
    
    // 联系信息
    contact: {
        email: "sukeforever@163.com",
        phone: "18602949687",
        address: "江苏徐州",
        website: "https://your-website.com"
    },
    
    // 社交媒体链接
    social: {
        github: "https://github.com/MiZiYi",
        linkedin: "https://linkedin.com/in/yourusername",
        twitter: "https://twitter.com/yourusername",
        wechat: "sukeforever"
    },
    
    // 关于我
    about: "我是一名充满激情的售前工程师，拥有5年的售前经验。我热爱学习新技术，并且具有良好的团队协作能力。",
    
    // 技能分类
    skills: {
        "前端技术": ["HTML5", "CSS3", "JavaScript", "React", "Vue.js", "TypeScript"],
        "后端技术": ["Node.js", "Express", "MongoDB", "MySQL"],
        "开发工具": ["Git", "Webpack", "VS Code", "Figma"]
    },
    
    // 工作经验
    experience: [
        {
            period: "2019 - 至今",
            title: "售前工程师",
            company: "联通数字科技有限公司",
            description: [
                "负责公司核心产品的前端架构设计和开发",
                "带领3人售前团队，提升团队效率",
                "优化网站性能，提升用户体验"
            ]
        },
        {
            period: "2020 - 2022",
            title: "前端开发工程师",
            company: "某某网络科技公司",
            description: [
                "参与电商平台的开发和维护",
                "实现响应式设计，提升移动端体验",
                "与后端团队协作，完成API对接"
            ]
        }
    ],
    
    // 项目展示
    projects: [
        {
            name: "企业管理系统",
            description: "基于React和Node.js的现代化企业管理系统，包含用户管理、权限控制、数据统计等功能。",
            image: "https://via.placeholder.com/300x200/3B82F6/FFFFFF?text=项目1",
            technologies: ["React", "Node.js", "MongoDB"],
            link: "https://project1.com"
        },
        {
            name: "电商平台",
            description: "响应式电商网站，支持商品展示、购物车、订单管理、支付集成等完整功能。",
            image: "https://via.placeholder.com/300x200/10B981/FFFFFF?text=项目2",
            technologies: ["Vue.js", "Express", "MySQL"],
            link: "https://project2.com"
        }
    ],
    
    // 教育背景
    education: {
        degree: "计算机科学与技术",
        school: "西安邮电大学",
        period: "2016-2019",
        level: "工学硕士学位"
    },
    
    // 主题配置
    theme: {
        primaryColor: "#4F46E5",
        secondaryColor: "#7C3AED",
        accentColor: "#06B6D4"
    }
};

// 导出配置
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PERSONAL_CONFIG;
} else {
    window.PERSONAL_CONFIG = PERSONAL_CONFIG;
}



