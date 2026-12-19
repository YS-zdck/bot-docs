# 变更记录

## 20261218

### 新增

- **自动建议（`suggest_prompt`）**：单聊消息（`POST /v2/users/{user_openid}/messages`）的文本、Markdown 消息，以及发送流式消息（`POST /v2/users/{user_openid}/stream_messages`）支持携带自动建议，单条消息最多 3 条、每条建议最多 20 个汉字。
- **[API 调用指南](./dev-prepare/api-call-guide.md)**：新增「错误处理与重试策略」，说明可重试错误的退避与凭证刷新方式、不可重试错误的处理原则，并补充重点错误场景处理说明与异常调用处罚策略。

### 下线

- **群聊消息接收开关事件**：`GROUP_MSG_RECEIVE`（群聊消息接收开启）、`GROUP_MSG_REJECT`（群聊消息接收关闭）两个事件已下线，合并至 `GROUP_BOT_RECV_SCOPE_CHANGE`（机器人接收消息范围变更）事件。发送群聊消息接口的 `event_id` 支持事件同步调整为 `GROUP_BOT_RECV_SCOPE_CHANGE`。
- **频道公告接口**：创建频道公告（`POST /guilds/{guild_id}/announces`）、删除频道公告（`DELETE /guilds/{guild_id}/announces/{message_id}`）两个接口此前已下线，本次仅补充文档中的下线标注与说明，不涉及接口变更。

## 20261211

### 新增

- **[查询群公告列表](./server-inter/group/manage/get-announces.md)**（`GET /v2/groups/{group_openid}/announces`）：新增查询群公告列表接口，返回公告与入群须知，支持游标分页。
- **群机器人状态与权限事件**：新增 `GROUP_BOT_PROACTIVE_MSG_CHANGE`（机器人主动消息开关变更）、`GROUP_BOT_RECV_SCOPE_CHANGE`（机器人接收消息范围变更）、`GROUP_MEMBER_ROLE_CHANGE`（群成员角色变更）、`GROUP_BOT_PERMISSION_CHANGE`（机器人管理员权限变更）4 类事件。

### 优化

- **[获取群基本信息](./server-inter/group/manage/get-group-info.md)**（`GET /v2/groups/{group_openid}/info`）：响应新增 `owner_openid`（群主 openid）、`owner_union_openid`（群主在应用/开放平台下的统一标识（如有））；接口限频由 30 次/分钟调整为 30 次/秒（按 appid 维度）。
- **[获取机器人群内状态](./server-inter/group/manage/get-bot-state.md)**（`GET /v2/groups/{group_openid}/bot_state`）：响应新增 `admin_permissions`，返回机器人管理员权限项及群主授权状态，固定 3 项（`remove_member` / `recall_others_message` / `at_all_members`）。

## 20261127

### 新增

- **群成员详情**：错误码补充 `40103002`（请求错误）、`40011028`（请求的资源不存在，用户/群已注销）。

### 优化

- **群消息撤回**：支持通过错误码区分消息已撤回的场景，新增 `40064009`（已被其他成员撤回）、`40064010`（已被本机器人撤回，无法重复操作）。
- **单聊发送消息**：`msg_id` 有效期说明修正为 60 分钟内有效。

### 说明

- **互动事件**：官方精简 `INTERACTION_CREATE` 的互动类型枚举说明，仅保留 `11`、`12`、`13`；本地已有的用户授权变更（`type=18`）、清空会话（`type=14`）等说明予以保留。

## 20261117

### 新增

- **群消息私聊回复**：群消息的 `msg_id` 可用于发送单聊消息接口（`POST /v2/users/{user_openid}/messages`），私聊回复该群消息的发送者，要求该用户与机器人为好友关系。有效期与回复次数按群消息规则计算，且与群内回复共用次数上限。
- **群消息被动回复次数**：机器人开发者（机器人账号的管理员）为群主或管理员时，该群每条消息的被动回复次数上限由 5 次提升至 50 次（群内回复与私聊回复均适用）。

### 优化

- **群消息被动回复有效期**：由 5 分钟延长至 60 分钟（群内回复与私聊回复均适用）。

## 20261116

### 新增

- **[获取用户基本信息](./server-inter/user/manage/get-user-info.md)**（`GET /v2/users/{user_openid}/info`）：新增获取用户基本信息接口，返回昵称、头像及是否接收主动推送。
- **单聊消息**：下发事件中增加消息发送者的昵称、头像。
- **群聊消息**：下发事件中增加 `member_nickname`（群内昵称）字段及头像。
- **群统一标识**：获取群基本信息接口，以及机器人进群、退群、群成员增减、群消息等事件新增 `union_group_openid` 字段，支持跨应用关联群 openid（当绑定了 3 方应用时有效）。

### 优化

- **群成员批量移除**：移除 `add_to_member_blacklist` 参数与内邀限制，新增错误码 `40103011`、`40103012`。

## 20261114

- 修正了文档大部分的历史遗留问题
- 新增用户头像获取说明
- 同步了群成员昵称、头像和群union_openId的相关字段说明

## 20261028

### 新增

- **群聊 / 单聊消息**：新增图文卡片消息，支持在群聊和单聊场景下发送图文卡片（`msg_type=8`，`card` 字段）。

## 20261026

### 新增

- **群聊 @全部成员**：群聊场景的文本消息、markdown 消息支持使用 `<qqbot-at-everyone />` @全部成员，机器人需为该群管理员，且每个群每天仅可发送 1 次。

## 20261021

### 新增

- **[素材管理](./server-inter/message/material-management.md)**：支持将图片上传至平台，获取 `qqbot-media://` 引用后在 Markdown 消息中使用。

## 20261009


- **富媒体上传**（群聊 `/v2/groups/{group_openid}/files`、单聊 `/v2/users/{user_openid}/files`）：`raw_url` 说明细化为仅分片上传合并且 file_type 为图片/视频/语音时返回；错误码 `40093001` 描述修正为 BDH 通道异常；`40093002` 修正为超过今天。
- **全局自定义菜单**（`GET /v2/menu`、`PUT /v2/menu`）：移除 `MenuItem.align` 字段；Host 统一改为 `api.bot.qq.com`；补充 PUT 错误码 `40030008`、`40030013`、`40030014`、`40030016`、`40030020`。
- **群成员加入事件**（`GROUP_MEMBER_ADD`）：新增 `user_openid` 字段（跨应用统一标识，可能为空）；`timestamp` 标注为 Unix 秒。

## 20260916

### 优化

- **生成分享链接**（`/v2/generate_url_link`）：修正请求和响应字段说明。
- **消息事件**（群 @ 消息、群消息、单聊消息）：`ark_type` 枚举新增 `picture`（图片）取值说明。

## 20260903

### 新增

- **群管理接口**：新增群成员管理相关接口
  - 获取群成员列表
  - 获取群成员信息
  - 群成员批量移除
  - 群黑名单查询
  - 群黑名单操作

### 优化

- 修改了部分接口描述。

## 20260812

### 新增

- **自定义菜单**：新增查询、修改全局自定义菜单接口。
- **指令面板**：新增指令面板管理接口，支持查询列表、创建、查询详情、修改、删除及修改关联对象。

## 20260810

### 优化

- **接口调用域名统一**：所有接口调用域名统一为 `api.bot.qq.com`。

### 新增

- **群消息 / C2C 消息发送 Markdown 消息**：新增可选参数 `force_verify_image_resource`。开启后，当图片资源转存失败时，将中断消息发送并返回失败（默认关闭，保持原有行为）。
- **群管理接口**：新增群禁言管理相关接口
  - 查询用户禁言状态
  - 设置用户禁言
- **入群自动审批策略**：新增相关接口
- **入群申请审批**：新增相关接口
  - 拉取入群申请列表
  - 审批入群请求
- **事件**：新增用户入群申请事件。
