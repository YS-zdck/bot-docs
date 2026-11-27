# 消息交互概述

机器人可通过消息按钮、文字链等方式与用户进行交互。

## 消息按钮互动流程

1. 机器人发送带有 `keyboard` 字段的消息。
2. 用户点击按钮后，平台推送 `INTERACTION_CREATE` 事件，类型枚举见[互动事件类型](./interaction-type.md)。
3. 机器人调用 `PUT /interactions/{interaction_id}` 响应互动。

## 携带 keyboard

发送单聊或群聊消息时，可通过 `keyboard` 使用按钮模板或自定义按钮：

### 模板按钮

```json
{
  "keyboard": {
    "id": "keyboard_id"
  }
}
```

### 自定义按钮

可通过 `keyboard.content.rows` 配置布局、展示内容、操作权限和点击行为。以下是一处配置多批按钮、动态提取生成行为按钮的示例：

```json
{
  "keyboard": {
    "id": "keyboard_id_xxx",
    "content": {
      "rows": [
        {
          "buttons": [
            {
              "id": "button_1",
              "render_data": {
                "label": "确认",
                "visited_label": "已确认",
                "style": 1
              },
              "action": {
                "type": 2,
                "permission": {
                  "type": 2,
                  "specify_role_ids": [],
                  "specify_user_ids": []
                },
                "click_limit": 1,
                "data": "/action_confirm",
                "at_bot_show_channel_list": false,
                "reply": true,
                "enter": true
              }
            }
          ]
        }
      ]
    }
  }
}
```

自定义按钮的完整字段说明详见[消息按钮](./msg-btn.md)。

## 响应互动

收到 `INTERACTION_CREATE` 后，应使用事件包 `d.id` 中的互动事件 ID 调用响应接口，该 ID 不包含 `INTERACTION_CREATE:` 前缀。指令回调场景需要在 3 秒内响应，建议收到事件后立即处理，避免用户侧无反馈。

## 菜单与指令面板

- [全局自定义菜单](./custom-menu.md)：仅用于单聊，对机器人的全部单聊用户生效。`PUT /v2/menu` 采用整体覆盖语义。
- [指令面板管理](./command-panel.md)：支持单聊、群聊、文字子频道和频道私信。单聊和群聊可选择全局或指定对象生效，频道文字子频道和频道私信只能全局生效。

自定义菜单与指令面板是两套独立配置。修改其中一项不会同步修改另一项；调用前还应确认机器人已开通相应场景权限。

## 其他交互能力

- [消息交互操作栏](./action-bar.md)：在单聊消息上配置赞踩、语音播放、重新生成等操作，并接收操作反馈。
- [表情表态](./emoji.md)：仅频道消息支持添加或删除表情表态。
- [文字链](./text-chain.md)：在支持的消息中使用可点击文字链接。
