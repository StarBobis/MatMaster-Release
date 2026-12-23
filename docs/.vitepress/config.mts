import { defineConfig } from 'vitepress'


const basePath = (process.env.PAGES_BASE_PATH ?? '').replace(/^\/+|\/+$/g, '')
const base = basePath ? `/${basePath}/` : '/'

export default defineConfig({
  lang: 'zh-CN',
  title: 'MatMaster',
  description: 'MatMaster 是 Windows 上的节点式材质工作台，支持 HLSL 与 GLSL 混合连线、实时预览和 DDS 烘焙。',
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
      { text: '使用文档', link: '/guide/getting-started' },
      { text: '赞助获取', link: 'https://afdian.com/a/NicoMico666' }
    ],
    sidebar: {
      '/guide/': [{
        text: '使用 MatMaster',
        items: [
          { text: '快速开始', link: '/guide/getting-started' },
          { text: '材质图与实时预览', link: '/guide/workbench' },
          { text: '烘焙与导出', link: '/guide/baking' },
          { text: '连接 MCP', link: '/guide/mcp' }
        ]
      }]
    },
    outline: { label: '本页目录', level: [2, 3] },
    docFooter: { prev: '上一篇', next: '下一篇' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '文档导航',
    darkModeSwitchLabel: '主题',
    skipToContentLabel: '跳到正文'
  }
})
