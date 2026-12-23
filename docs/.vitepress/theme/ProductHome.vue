<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import {
  Aperture,
  BookOpen,
  Box,
  Cable,
  Clapperboard,
  Cpu,
  Crosshair,
  Download,
  ExternalLink,
  GitFork,
  Heart,
  Layers3,
  Menu,
  Monitor,
  Music,
  Paintbrush,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  X
} from 'lucide-vue-next'
import { sponsorName, sponsorUrl } from './community'

const samples = [
  { id: 'copper', name: '缎面铜', english: 'Satin Copper' },
  { id: 'celadon', name: '青釉陶瓷', english: 'Celadon Glaze' },
  { id: 'titanium', name: '抛光钛', english: 'Polished Titanium' }
]
const active = ref(0)
const sample = computed(() => samples[active.value])
const menuOpen = ref(false)
const guide = withBase('/guide/getting-started.html')
const mcpGuide = withBase('/guide/mcp.html')
const materialPath = (id: string) => withBase(`/materials/${id}.webp`)
const specs = [
  { icon: Cpu, value: 'D3D11 / D3D12', name: '原生双管线回放' },
  { icon: Cable, value: '187 MCP Tools', name: '全链路 AI 驱动' },
  { icon: Layers3, value: 'GLB / PBR / DDS', name: '多引擎烘焙与桥接' },
  { icon: Clapperboard, value: '16 Actors · 60+ FPS', name: '跨游戏实时影棚' }
]
</script>

<template>
  <div class="product">
    <a class="skip" href="#main">跳到正文</a>
    <header class="mast">
      <div class="wrap mast-inner">
        <a class="brand" :href="withBase('/')" aria-label="MatMaster 首页"><img :src="withBase('/mark.png')" width="34" height="34" alt="">MatMaster</a>
        <nav class="wide-nav" aria-label="主导航">
          <a class="current" href="#main">产品概览</a><a href="#workflow">AI 能力全景</a><a :href="guide">文档指南</a><a :href="mcpGuide">接入 AI</a>
        </nav>
        <div class="mast-actions">
          <a class="quiet-btn" href="#community"><Heart :size="16" />赞助获取</a>
          <button class="menu-toggle" aria-label="导航菜单" :aria-expanded="menuOpen" aria-controls="phone-nav" @click="menuOpen = !menuOpen"><component :is="menuOpen ? X : Menu" :size="21" /></button>
        </div>
      </div>
      <nav v-if="menuOpen" id="phone-nav" class="phone-nav" aria-label="移动导航" @click="menuOpen = false">
        <a href="#main">产品概览</a><a href="#workflow">AI 能力全景</a><a :href="guide">文档指南</a><a :href="mcpGuide">接入 AI</a>
      </nav>
    </header>

    <main id="main">
      <section class="hero-shell" aria-labelledby="hero-title">
        <div class="wrap hero">
          <div class="hero-copy">
            <div class="eyebrow"><i></i>AI-NATIVE GRAPHICS WORKBENCH</div>
            <h1 id="hero-title">把专业图形工作，<br><em>交给 AI 完成。</em></h1>
            <p>MatMaster 是为 AI 打造的 Windows 材质、贴图与跨游戏渲染工作台。你无需学习节点连线或着色器细节——只需接入你的 AI，说清想要的效果，抓帧还原、贴图生成、材质复刻、Blender 交付与跨游戏影棚编排都会在你看得见的窗口里自动完成。</p>
            <div class="hero-actions">
              <a class="cta-primary" :href="mcpGuide"><Cable :size="18" />接入你的 AI</a>
              <a class="cta-secondary" :href="guide"><BookOpen :size="18" />了解全部效果</a>
              <a class="cta-secondary" href="#community"><Download :size="18" />赞助获取</a>
            </div>
            <div class="platform"><Monitor :size="15" /> Windows x64 · Streamable HTTP &amp; stdio MCP</div>
          </div>

          <div class="lab" :class="'finish-' + sample.id" role="group" aria-label="交互材质样本">
            <div class="lab-head"><span><Crosshair :size="15" />实时光学预览</span><span class="counter">{{ String(active + 1).padStart(2, '0') }} <i>/</i> 03</span></div>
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
        <div class="eyebrow"><i></i>WHAT AI CAN ACHIEVE</div>
        <h2 id="workflow-title">接入 AI 之后，你能直接得到这些效果。</h2>
        <div class="feature-grid">
          <a class="feature" :href="withBase('/guide/rdc-and-native-render.html')">
            <div class="feature-art rdc-art" aria-hidden="true">
              <div class="art-pill"><ScanSearch :size="14" />.RDC CAPTURE</div>
              <div class="art-chain"><span>D3D11 / D3D12</span><i></i><span>NATIVE PASSES</span><i></i><span>LIGHTS</span></div>
            </div>
            <div class="feature-copy"><h3>抓帧一键还原与原生渲染</h3><p>无需安装 RenderDoc，直接把 D3D11 / D3D12 抓帧还原为可实时编辑、带真实游戏灯光与原生多 Pass 的完整工程。</p></div>
          </a>

          <a class="feature" :href="withBase('/guide/workbench.html')">
            <div class="feature-art light-art" aria-hidden="true"><div class="light-arc"></div><img :src="materialPath('celadon')" alt="" loading="lazy" width="1030" height="920"><span><Sparkles :size="13" />PRECISE REF · 270 LAYERS</span></div>
            <div class="feature-copy"><h3>材质复刻、精确参考与预览</h3><p>锁定参考图局部质感即可合成物理材质图，支持 HLSL / GLSL 混编、270 套材质叠加与影棚级实时打光对照。</p></div>
          </a>

          <a class="feature" :href="withBase('/guide/textures-and-paint.html')">
            <div class="feature-art maps-art" aria-hidden="true"><div v-for="map in ['color', 'normal', 'roughness']" :key="map"><img :src="withBase('/materials/map-' + map + '.webp')" alt="" loading="lazy" width="128" height="128"><span>{{ map }}</span></div></div>
            <div class="feature-copy"><h3>AI 贴图生成与 3D 精细绘制</h3><p>仅给白模与基础色即可按目标管线生成全套立体法线与控制贴图，支持程序化与生图双路线、原格式继承及 3D/UV 精修。</p></div>
          </a>

          <a class="feature" :href="withBase('/guide/pipelines-and-qa.html')">
            <div class="feature-art graph-art" aria-hidden="true">
              <div class="graph-node"><GitFork :size="15" />可复用管线<div>PIPELINE</div></div><i class="wire"></i><div class="graph-node output"><ShieldCheck :size="15" />量化验收<div>AUDIT &amp; QA</div></div>
            </div>
            <div class="feature-copy"><h3>风格管线迁移与自动质检</h3><p>把成熟渲染风格沉淀为可复用管线批量迁移新模型，AI 自动跑多候选对比、误差验收、通道追踪与全工程自检。</p></div>
          </a>

          <a class="feature" :href="withBase('/guide/baking.html')">
            <div class="feature-art bake-art" aria-hidden="true">
              <div class="art-badges">
                <span><Box :size="14" />Blender GLB</span>
                <span><Layers3 :size="14" />Realtime PBR</span>
                <span><Aperture :size="14" />Blender 实时渲染器</span>
              </div>
            </div>
            <div class="feature-copy"><h3>多目标烘焙与 Blender 协同</h3><p>将复杂材质智能展 UV 烘焙成可实时响应灯光的高品质 GLB / PBR / DDS，也可把 MatMaster 直接接入 Blender 充当跨管线渲染引擎。</p></div>
          </a>

          <a class="feature" :href="withBase('/guide/studio.html')">
            <div class="feature-art studio-art" aria-hidden="true">
              <div class="art-stage-dots"><i></i><i></i><i></i></div>
              <div class="art-stage-meta"><span><Clapperboard :size="14" />16 角色同台</span><span><Paintbrush :size="14" />IK &amp; 动作重定向</span><span><Music :size="14" />音乐卡点</span></div>
            </div>
            <div class="feature-copy"><h3>渲染舞台与跨游戏影棚</h3><p>让来自不同游戏、不同图形管线的角色在同一 3D 影棚 60+ FPS 同框演出，支持跨骨骼动作重定向、IK 摆姿、多轨编舞与节拍同步。</p></div>
          </a>
        </div>
        <div class="mcp-line"><Cable :size="21" /><p><strong>专为 AI 协作而生</strong><span>只需填写一个本地 MCP 地址，你的 AI 就能自动检索 187 项工具与内置专业技能，在你眼前的窗口里一步步交付成品。</span></p><a :href="mcpGuide">查看接入方式</a></div>
      </section>

      <section id="community" class="community">
        <div class="wrap community-inner">
          <div><div class="eyebrow"><i></i>SPONSOR</div><h2>获取 MatMaster</h2><p>MatMaster 目前通过爱发电内测分发。赞助作者后即可获取最新 Windows x64 版本。</p></div>
          <div class="group-card">
            <div><span>赞助支持 MatMaster 获取此工具</span><strong>{{ sponsorName }}</strong></div>
            <a class="copy-btn" :href="sponsorUrl" target="_blank" rel="noopener"><ExternalLink :size="17" />前往爱发电赞助</a>
          </div>
        </div>
      </section>
    </main>
    <footer class="wrap foot"><a class="brand" :href="withBase('/')"><img :src="withBase('/mark.png')" width="25" height="25" alt="">MatMaster</a><a :href="guide">文档指南</a></footer>
  </div>
</template>
