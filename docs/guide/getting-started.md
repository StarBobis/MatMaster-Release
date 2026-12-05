<script setup>
import { groupNumber } from '../.vitepress/theme/community'
</script>

# 快速开始

MatMaster 是 Windows x64 上的节点式材质工作台。桌面界面和 MCP 客户端编辑同一份工程，材质图可用于实时预览与 DDS 烘焙。

## 获取工作台

1. 打开 QQ，搜索群号 **{{ groupNumber }}** 并申请加入 MatMaster 交流群。最新版本仅在群内分享。
2. 获取 Windows x64 ZIP，把整个压缩包解压到一个文件夹。
3. 保留程序旁边的 `fonts/` 目录，双击 `MatMaster.exe`。需要用本地 AI 客户端连接工作台时，再使用同目录的 `MatMasterMcp.exe`。

## 打开第一个工程

手边有 `.matmaster` 工程时，按 **Ctrl+O** 打开它。贴图和模型使用相对路径的工程，请保留原有目录结构。

从空白工程开始时，按 **Ctrl+N** 创建工程。把带 UV 的 OBJ 模型和一张底色贴图拖入工作台，选择要编辑的模型部位。将贴图节点的颜色输出连到底色输入，观察视口里的模型。按 **Ctrl+S** 保存。

## 看看光泽如何变化

在三维视口左键拖动以环绕模型，滚轮缩放。按住 **Shift** 并用左键拖动来调整主光方向。对比同一部位在正光和侧光下的外观，再回到材质图调整参数。

接下来可学习[编辑材质图与观察光照](./workbench)，或[烘焙第一套 DDS 贴图](./baking)。
