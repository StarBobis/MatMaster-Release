# 连接 MCP

MatMaster 的 MCP 接口让 AI 客户端操作已经打开的可见工作台。你可以在窗口中观察节点选择、参数编辑和预览变化。

## 连接到窗口地址

启动 `MatMaster.exe`，打开 **设置 → MCP**。把窗口显示的连接地址复制到支持该传输方式的 MCP 客户端。连接成功后，可先请求读取当前工程或列出工作台支持的工具。

## 使用本地 stdio 桥接

需要 stdio 连接时，在客户端的 MCP 配置中填写程序的实际解压路径，并传入 `--mcp`。例如程序解压在 `D:/Tools/MatMaster` 时可以使用以下配置。

```json
{
  "mcpServers": {
    "matmaster": {
      "command": "D:/Tools/MatMaster/MatMaster.exe",
      "args": ["--mcp"]
    }
  }
}
```

只打开一个工作台窗口时，桥接入口会自动连接。多个窗口同时打开时，使用 `"args": ["--mcp", "--pid", "1234"]`，将示例数字换成目标 MatMaster 的实际进程 ID。

## 试一次只读操作

先让客户端调用 `get_runtime_events` 取得当前日志游标，再调用 `get_project` 读取工程。可以这样提问：“请列出当前部位的材质节点，并解释每张贴图连到了哪个阶段。”窗口中可直接选择节点，对照 AI 读到的工程数据。
