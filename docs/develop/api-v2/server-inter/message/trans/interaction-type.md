# 互动事件类型

`INTERACTION_CREATE` 事件在用户与机器人互动时下发，`d.type` 用于区分互动类型，`d.data.type` 表示对应的互动数据类型。互动事件需要通过 [互动事件响应](./interactions-response.md) 接口回应，否则客户端会一直处于 loading 状态直到超时。

- **事件基本**

| **项目** | **值** |
| --- | --- |
| 事件名 | `INTERACTION_CREATE` |
| Intent | `INTERACTION (1<<26)` |
| 推送方式 | WebSocket |

## 互动类型（d.type）

| **type** | **名称** | **是否需调用响应接口** | **说明** |
| --- | --- | --- | --- |
| 11 | 消息按钮回调（`INLINE_KEYBOARD`） | 需要 | 用户点击消息中的内联键盘按钮，详见[按钮交互](./msg-btn.md) |
| 12 | 单聊快捷菜单回调（`CALLBACK_COMMAND`） | 需要 | 用户点击单聊场景下的自定义菜单，详见[自定义菜单](./custom-menu.md) |
| 13 | 消息反馈（`MESSAGE_FEEDBACK`） | 无需 | 用户对智能体消息点赞/点踩，反馈值见 `resolved.feedback_opt`，详见[操作反馈](./action-bar.md) |
| 14 | 清空会话（`CLEAR_SESSION`） | 可选 | 用户清空智能体会话历史；回应且 `code=0` 时，客户端下发会话已清空小灰条提示 |
| 15 | 进出故事集（`IN_OUT_STORY`） | 无需 | 用户进入或退出故事集，动作见 `resolved.action`（`ENTER_STORY` / `QUIT_STORY`） |
| 16 | 切换模型（`SWITCH_MODEL`） | 无需 | 用户切换智能体模型，动作同为 `resolved.action` |
| 18 | 用户授权（`USER_AUTHORIZE`） | 无需 | 用户授权变更，`resolved.authorize_data.scope` 为 `c2c_push`，详见[用户授权变更](../../user/manage/event.md#用户授权变更) |
| 19 | 群授权（`GROUP_AUTHORIZE`） | 无需 | 群授权事件，`resolved.authorize_data.scope` 为 `group_push` |
| 20 | 群授权状态变更（`GROUP_AUTHORIZE_STATUS`） | 无需 | 群授权状态发生变化 |

::: tip 说明
官方文档（2026-11-27 更新后）仅在互动类型说明中列出 `11`、`12`、`13`；`14`~`16`、`18`~`20` 依据 `data.type` 枚举、`resolved` 字段说明及历史版本文档整理，实际下发以平台事件为准。
:::

## 互动数据类型（d.data.type）

| **type** | **含义** |
| --- | --- |
| 11 | 消息按钮点击 |
| 12 | 快捷菜单点击 |
| 13 | 消息反馈点击 |
| 14 | 清空会话点击 |
| 15 | 故事集点击 |
| 16 | 切换模型点击 |

`d.data.type` 与外层 `d.type` 含义一致，通常取值相同。

## 事件体字段

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| id | string | 事件 ID，用于被动消息发送和互动回调，调用响应接口时需去掉 `INTERACTION_CREATE:` 前缀 |
| type | integer | 互动类型，见上文 |
| scene | string | 事件发生场景：`c2c` 单聊、`group` 群聊、`guild` 频道 |
| chat_type | integer | 聊天场景：`0` 频道、`1` 群聊、`2` 单聊 |
| timestamp | string | 触发时间，RFC3339 格式 |
| guild_id | string | 频道 OpenID（仅频道场景有值） |
| channel_id | string | 子频道 OpenID（仅频道场景有值） |
| user_openid | string | 用户 OpenID（仅单聊场景有值） |
| group_openid | string | 群 OpenID（仅群聊场景有值） |
| group_member_openid | string | 群成员 OpenID（仅群聊场景有值） |
| data | InteractionData | 互动数据 |
| version | integer | 版本号，默认 `1` |
| application_id | string | 机器人 AppID |

### InteractionData

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| type | integer | 互动数据类型，与外层 `type` 含义一致 |
| resolved | InteractionResolved | 解析后的互动数据 |

### InteractionResolved

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| button_data | string | 按钮的 `data` 字段值（发送消息按钮时设置）；消息反馈场景下为回调数据 |
| button_id | string | 按钮的 `id` 字段值（发送消息按钮时设置） |
| user_id | string | 操作用户 ID（仅频道场景有值） |
| feature_id | string | 功能 ID（仅快捷菜单有值，管理端设置） |
| message_id | string | 操作的消息 ID（频道场景为消息 OpenID；消息反馈场景为机器人消息 ID） |
| feedback_opt | string | 反馈选项（仅 `type=13`）：`LIKE` 点赞、`UNLIKE` 点踩 |
| checked | integer | 反馈选项是否选中（仅 `type=13`） |
| action | string | 操作类型：`type=15` 故事集为 `ENTER_STORY` / `QUIT_STORY`；`type=16` 切换模型为对应操作动作 |
| message_scene | InteractionMessageScene | 消息场景信息（仅 `type=13`） |
| authorize_data | AuthorizeData | 授权数据（仅 `type=18`、`19` 用户/群授权事件） |

### InteractionMessageScene

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| ext | string[] | 扩展信息键值对列表，例如 `disable_net_search=1` 表示关闭联网搜索 |

### AuthorizeData

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| opt_scene | string | 授权操作场景：`setting` 资料页设置、`dialog` 弹窗授权 |
| scope | string | 授权范围：`c2c_push` 单聊主动消息推送、`group_push` 群主动消息推送 |

## 事件示例

消息按钮回调（群聊）：

```json
{
  "application_id": "102345678",
  "chat_type": 1,
  "data": {
    "resolved": {
      "button_data": "eyJjb21tYW5kIjogInNhbXBsZSJ9"
    },
    "type": 11
  },
  "group_member_openid": "A1B2C3D4E5F6A1B2C3D4E5F6A1B2C3D4",
  "group_openid": "B2C3D4E5F6A1B2C3D4E5F6A1B2C3D4E5",
  "id": "06915133-7aef-46ed-94f7-c50939e285ae",
  "scene": "group",
  "timestamp": "2026-07-20T21:53:54+08:00",
  "type": 11,
  "version": 1
}
```

用户授权变更（单聊）：

```json
{
  "application_id": "102345678",
  "data": {
    "resolved": {
      "authorize_data": {
        "opt_scene": "setting",
        "scope": "c2c_push"
      }
    }
  },
  "id": "c30c003e-9454-4450-8e5e-665267c088c4",
  "scene": "c2c",
  "timestamp": "2026-07-20T21:54:38+08:00",
  "type": 18,
  "user_openid": "A1B2C3D4E5F6A1B2C3D4E5F6A1B2C3D4",
  "version": 1
}
```

## 相关文档

- [消息交互概述](./overview.md)
- [互动事件响应](./interactions-response.md)
- [按钮交互](./msg-btn.md)
- [操作反馈](./action-bar.md)
- [用户授权变更](../../user/manage/event.md#用户授权变更)
