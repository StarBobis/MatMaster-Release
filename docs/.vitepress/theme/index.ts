import { h } from 'vue'
import { useData, type Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import ProductHome from './ProductHome.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout() {
    const { frontmatter } = useData()
    return frontmatter.value.layout === 'product' ? h(ProductHome) : h(DefaultTheme.Layout)
  }
} satisfies Theme
