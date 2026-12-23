import { defineConfig } from 'vitepress'

const basePath = (process.env.PAGES_BASE_PATH ?? '').replace(/^\/+|\/+$/g, '')
const base = basePath ? `/${basePath}/` : '/'

export default defineConfig({
  lang: 'zh-CN',
  title: 'MatMaster',
  description: 'MatMaster 是为 AI 打造的 Windows 原生材质、贴图与跨游戏渲染工作台，接入 MCP 后即可由 AI 自动完成抓帧还原、贴图生成、材质复刻、多引擎烘焙与跨游戏影棚编排。',
  base,
  appearance: 'force-dark',
  head: [
    ['meta', { name: 'theme-color', content: '#101210' }],
    ['link', { rel: 'icon', href: base + 'favicon.ico' }]
  ],
  themeConfig: {
    logo: '/mark.png',
    nav: [
      { text: '产品概览', link: '/' },
      { text: '快速开始', link: '/guide/getting-started' },
      { text: '接入 AI', link: '/guide/mcp' },
      { text: '能力全景', link: '/guide/rdc-and-native-render' },
      { text: '赞助获取', link: 'https://afdian.com/a/NicoMico666' }
    ],
    sidebar: {
      '/guide/': [
        {
          text: '开始接入',
          items: [
            { text: '认识 MatMaster 与获取', link: '/guide/getting-started' },
            { text: '接入你的 AI（MCP）', link: '/guide/mcp' }
          ]
        },
        {
          text: '接入 AI 后能做到什么',
          items: [
            { text: '抓帧还原与原生渲染', link: '/guide/rdc-and-native-render' },
            { text: '材质复刻、精确参考与预览', link: '/guide/workbench' },
            { text: 'AI 贴图生成与 3D 绘制', link: '/guide/textures-and-paint' },
            { text: '可复用管线与量化验收', link: '/guide/pipelines-and-qa' },
            { text: '多目标烘焙与 Blender 协同', link: '/guide/baking' },
            { text: '渲染舞台与跨游戏影棚', link: '/guide/studio' }
          ]
        }
      ]
    },
    outline: { label: '本页目录', level: [2, 3] },
    docFooter: { prev: '上一篇', next: '下一篇' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '文档导航',
    darkModeSwitchLabel: '主题',
    skipToContentLabel: '跳到正文'
  }
})
