<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { Aperture, BookOpen, Box, Cable, Check, Copy, Cpu, Crosshair, Download, GitFork, Layers3, Menu, MessageCircle, Monitor, X } from 'lucide-vue-next'
import { groupNumber } from './community'

const samples = [
  { id: 'copper', name: '缎面铜', english: 'Satin Copper' },
  { id: 'celadon', name: '青釉陶瓷', english: 'Celadon Glaze' },
  { id: 'titanium', name: '抛光钛', english: 'Polished Titanium' }
]
const active = ref(0)
const sample = computed(() => samples[active.value])
const menuOpen = ref(false)
const copyStatus = ref('')
const guide = withBase('/guide/getting-started.html')
const materialPath = (id: string) => withBase(`/materials/${id}.webp`)
const specs = [
  { icon: Cpu, value: 'Direct3D 11', name: '原生渲染' },
  { icon: GitFork, value: 'HLSL / GLSL', name: '着色语言' },
  { icon: Layers3, value: 'DDS', name: '贴图烘焙' },
  { icon: Cable, value: 'MCP', name: '工作台接口' }
]
async function copyGroup() {
  try {
    await navigator.clipboard.writeText(groupNumber)
    copyStatus.value = '群号已复制'
  } catch {
    copyStatus.value = '请长按或选中群号复制'
  }
}
</script>

<template>
  <div class="product">
    <a class="skip" href="#main">跳到正文</a>
    <header class="mast">
      <div class="wrap mast-inner">
        <a class="brand" :href="withBase('/')" aria-label="MatMaster 首页"><img :src="withBase('/mark.png')" width="34" height="34" alt="">MatMaster</a>
        <nav class="wide-nav" aria-label="主导航">
          <a class="current" href="#main">产品概览</a><a href="#workflow">工作流</a><a :href="guide">使用文档</a>
        </nav>
        <div class="mast-actions">
          <a class="quiet-btn" href="#community"><MessageCircle :size="16" />加入 QQ 群</a>
          <button class="menu-toggle" aria-label="导航菜单" :aria-expanded="menuOpen" aria-controls="phone-nav" @click="menuOpen = !menuOpen"><component :is="menuOpen ? X : Menu" :size="21" /></button>
        </div>
      </div>
      <nav v-if="menuOpen" id="phone-nav" class="phone-nav" aria-label="移动导航" @click="menuOpen = false">
        <a href="#main">产品概览</a><a href="#workflow">工作流</a><a :href="guide">使用文档</a>
      </nav>
    </header>

    <main id="main">
      <section class="hero-shell" aria-labelledby="hero-title">
        <div class="wrap hero">
          <div class="hero-copy">
            <div class="eyebrow"><i></i>MATERIAL WORKBENCH</div>
            <h1 id="hero-title">让材质，<br><em>在光中成形。</em></h1>
            <p>MatMaster 是为 Windows 打造的节点式材质工作台。连接着色器、实时观察光照，再把结果烘焙成 DDS 贴图。</p>
            <div class="hero-actions">
              <a class="cta-primary" href="#community"><Download :size="18" />获取 MatMaster</a>
              <a class="cta-secondary" :href="guide"><BookOpen :size="18" />阅读文档</a>
            </div>
            <div class="platform"><Monitor :size="15" /> Windows x64</div>
          </div>

          <div class="lab" :class="'finish-' + sample.id" role="group" aria-label="交互材质样本">
            <div class="lab-head"><span><Crosshair :size="15" />材质样本</span><span class="counter">{{ String(active + 1).padStart(2, '0') }} <i>/</i> 03</span></div>
            <div class="stage">
              <div class="stage-grid" aria-hidden="true"></div>
              <div class="orbit" aria-hidden="true"></div>
              <div class="ground" aria-hidden="true"></div>
              <Transition name="finish">
                <img :key="sample.id" class="orb" :src="materialPath(sample.id)" :alt="sample.name + '材质球，斜向刻槽显示表面反光'" width="1030" height="920" fetchpriority="high">
              </Transition>
            </div>
            <div class="sample-controls">
              <div class="sample-caption" aria-live="polite"><strong>{{ sample.name }}</strong><span>{{ sample.english }}</span></div>
              <div class="swatches" role="group" aria-label="切换材质样本">
                <button v-for="(option, index) in samples" :key="option.id" :class="['swatch', option.id]" :aria-label="'查看' + option.name" :title="option.name" :aria-pressed="active === index" @click="active = index"><i></i></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div class="spec-band"><dl class="wrap specs">
        <div v-for="spec in specs" :key="spec.value" class="spec"><component :is="spec.icon" :size="23" :stroke-width="1.45" /><div><dt>{{ spec.name }}</dt><dd>{{ spec.value }}</dd></div></div>
      </dl></div>

      <section id="workflow" class="wrap workflow" aria-labelledby="workflow-title">
        <div class="eyebrow"><i></i>WORKFLOW</div>
        <h2 id="workflow-title">从节点，到贴图。</h2>
        <div class="feature-grid">
          <a class="feature" :href="withBase('/guide/workbench.html#编辑材质图')">
            <div class="feature-art graph-art" aria-hidden="true">
              <div class="graph-node"><GitFork :size="15" />着色器<div>HLSL / GLSL</div></div><i class="wire"></i><div class="graph-node output"><Box :size="15" />材质输出<div>FINAL COLOR</div></div>
            </div>
            <div class="feature-copy"><h3>可编程材质图</h3><p>在一张图中连接 HLSL 和 GLSL，沿具名端口追踪每个计算阶段。</p></div>
          </a>
          <a class="feature" :href="withBase('/guide/workbench.html#观察光照')">
            <div class="feature-art light-art" aria-hidden="true"><div class="light-arc"></div><img :src="materialPath('celadon')" alt="" loading="lazy" width="1030" height="920"><span><Aperture :size="13" />STUDIO LIGHT</span></div>
            <div class="feature-copy"><h3>实时光照预览</h3><p>环绕模型、移动主光，观察粗糙度、高光与透明边缘的变化。</p></div>
          </a>
          <a class="feature" :href="withBase('/guide/baking.html')">
            <div class="feature-art maps-art" aria-hidden="true"><div v-for="map in ['color', 'normal', 'roughness']" :key="map"><img :src="withBase('/materials/map-' + map + '.webp')" alt="" loading="lazy" width="128" height="128"><span>{{ map }}</span></div></div>
            <div class="feature-copy"><h3>DDS 贴图烘焙</h3><p>导出底色、法线和粗糙度等通道，在相同机位对照原始与烘焙材质。</p></div>
          </a>
        </div>
        <div class="mcp-line"><Cable :size="21" /><p><strong>通过 MCP 协作</strong><span>让 AI 在你看得见的工作台里编辑同一张材质图。</span></p><a :href="withBase('/guide/mcp.html')">连接指南</a></div>
      </section>

      <section id="community" class="community">
        <div class="wrap community-inner">
          <div><div class="eyebrow"><i></i>COMMUNITY</div><h2>获取 MatMaster</h2><p>最新 Windows 版本仅在 QQ 群分享。打开 QQ，搜索群号即可申请加入。</p></div>
          <div class="group-card">
            <div><span>MatMaster 交流 QQ 群</span><strong>{{ groupNumber }}</strong></div>
            <button class="copy-btn" :aria-label="'复制 QQ 群号 ' + groupNumber" @click="copyGroup"><component :is="copyStatus === '群号已复制' ? Check : Copy" :size="17" />复制群号</button>
            <small class="copy-status" role="status">{{ copyStatus }}</small>
          </div>
        </div>
      </section>
    </main>
    <footer class="wrap foot"><a class="brand" :href="withBase('/')"><img :src="withBase('/mark.png')" width="25" height="25" alt="">MatMaster</a><a :href="guide">使用文档</a></footer>
  </div>
</template>
