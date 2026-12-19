# 事件

以下事件字段和示例均对应事件包中的 `d` 对象，不包含外层的 `op`、`id`、`t`。示例已替换用户、群、消息标识、昵称、头像参数和消息凭据；示例值均为虚构，不能用于实际接口调用。

## 机器人加入群聊

- **基本概况**

<table>
	<tr>
	  <th colspan="2">基本</th>
	</tr>
  <tr>
    <td>intents</td>
    <td>1<<25</td>
	</tr>
  <tr>
    <td>事件类型</td>
    <td>GROUP_ADD_ROBOT</td>
	</tr>
	<tr>
    <td>触发场景</td>
    <td>机器人被添加到群聊</td>
	</tr>
  <tr>
    <td>权限要求</td>
    <td>暂无</td>
	</tr>
	<tr>
    <td>推送方式</td>
    <td>Websocket</td>
	</tr>
</table>

- **事件字段**

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| timestamp | int | 加入时间戳（Unix 秒） |
| group_openid | string | 加入群的群openid |
| union_group_openid | string | 群的统一 OpenID，可能为空 |
| op_member_openid | string | 操作添加机器人进群的群成员openid |

- **事件示例**

```json
{
  "timestamp": 1794628860,
  "group_openid": "A4D76CB596E0E0DE0638192122327AE9",
  "op_member_openid": "D3F1C5C7C7BC16E0C2734A9BCD26719C",
  "union_group_openid": "A4D76CB596E0E0DE0638192122327AE9"
}
```

## 机器人退出群聊

- **基本概况**

<table>
	<tr>
	  <th colspan="2">基本</th>
	</tr>
  <tr>
    <td>intents</td>
    <td>1<<25</td>
	</tr>
  <tr>
    <td>事件类型</td>
    <td>GROUP_DEL_ROBOT</td>
	</tr>
	<tr>
    <td>触发场景</td>
    <td>机器人被移出群聊或所在群解散</td>
	</tr>
  <tr>
    <td>权限要求</td>
    <td>暂无</td>
	</tr>
	<tr>
    <td>推送方式</td>
    <td>Websocket</td>
	</tr>
</table>

- **事件字段**

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| timestamp | int | 退出时间戳（Unix 秒） |
| group_openid | string | 移除群的群openid |
| union_group_openid | string | 群的统一 OpenID，可能为空 |
| op_member_openid | string | 操作移除机器人的群成员 OpenID，可能不携带 |
| dismiss | bool | 群解散标记，`true` 表示所在群已解散 |

- **事件示例**

```json
{
  "timestamp": 1794628920,
  "group_openid": "04348AB2D18D71752CA5E6B53345BB1C",
  "dismiss": true,
  "union_group_openid": "04348AB2D18D71752CA5E6B53345BB1C"
}
```


## 群聊消息接收关闭【已下线】

::: warning 情况说明
该事件已下线，已合并至机器人接收消息范围变更（`GROUP_BOT_RECV_SCOPE_CHANGE`）事件。
:::

- **基本概况**

<table>
	<tr>
	  <th colspan="2">基本</th>
	</tr>
  <tr>
    <td>intents</td>
    <td>1<<25</td>
	</tr>
  <tr>
    <td>事件类型</td>
    <td>GROUP_MSG_REJECT</td>
	</tr>
	<tr>
    <td>触发场景</td>
    <td>群管理员主动在机器人资料页操作关闭通知</td>
	</tr>
  <tr>
    <td>权限要求</td>
    <td>暂无</td>
	</tr>
	<tr>
    <td>推送方式</td>
    <td>Websocket</td>
	</tr>
</table>

- **事件字段**

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| timestamp | int | 操作的时间戳 |
| group_openid | string | 操作群的群openid |
| op_member_openid | string | 操作群成员的openid |

- **事件示例**

```json
{
	"group_openid": "C9F778FE6ADF9D1D1DBE395BF744A33A",
	"op_member_openid": "E4F4AEA33253A2797FB897C50B81D7ED",
	"timestamp": 1699240458
}
```

## 群聊消息接收开启【已下线】

::: warning 情况说明
该事件已下线，已合并至机器人接收消息范围变更（`GROUP_BOT_RECV_SCOPE_CHANGE`）事件。
:::

- **基本概况**

<table>
	<tr>
	  <th colspan="2">基本</th>
	</tr>
  <tr>
    <td>intents</td>
    <td>1<<25</td>
	</tr>
  <tr>
    <td>事件类型</td>
    <td>GROUP_MSG_RECEIVE</td>
	</tr>
	<tr>
    <td>触发场景</td>
    <td>群管理员主动在机器人资料页操作开启通知</td>
	</tr>
  <tr>
    <td>权限要求</td>
    <td>暂无</td>
	</tr>
	<tr>
    <td>推送方式</td>
    <td>Websocket</td>
	</tr>
</table>

- **事件字段**

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| timestamp | int | 操作的时间戳 |
| group_openid | string | 操作群的群openid |
| union_group_openid | string | 群的统一 OpenID，可能为空 |
| op_member_openid | string | 操作群成员的openid |

- **事件示例**

```json
{
	"group_openid": "C9F778FE6ADF9D1D1DBE395BF744A33A",
	"union_group_openid": "C9F778FE6ADF9D1D1DBE395BF744A33A",
	"op_member_openid": "E4F4AEA33253A2797FB897C50B81D7ED",
	"timestamp": 1699240477
}
```

## 群成员加入群聊

- **基本概况**

<table>
	<tr>
	  <th colspan="2">基本</th>
	</tr>
  <tr>
    <td>intents</td>
    <td>GROUP_MEMBER_EVENT (1&lt;&lt;24)</td>
	</tr>
  <tr>
    <td>事件类型</td>
    <td>GROUP_MEMBER_ADD</td>
	</tr>
	<tr>
    <td>触发场景</td>
    <td>成员加入群聊时触发</td>
	</tr>
  <tr>
    <td>权限要求</td>
    <td>暂无</td>
	</tr>
	<tr>
    <td>推送方式</td>
    <td>Websocket</td>
	</tr>
</table>

- **事件字段**

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| timestamp | int | 加入的时间戳（Unix 秒） |
| group_openid | string | 群的 openid |
| union_group_openid | string | 群的统一 OpenID，可能为空 |
| member_openid | string | 加入成员的 openid |
| union_openid | string | 成员的统一 OpenID，可能为空 |
| user_openid | string | 部分事件可能携带的用户 OpenID，本次实际事件未携带 |

- **事件示例**

```json
{
  "timestamp": 1794628980,
  "group_openid": "C271469CA216299B29AF9F5822E96056",
  "member_openid": "994513137D78776272384F6FE107D389",
  "union_group_openid": "C271469CA216299B29AF9F5822E96056",
  "union_openid": "994513137D78776272384F6FE107D389"
}
```

## 群成员退出群聊

- **基本概况**

<table>
	<tr>
	  <th colspan="2">基本</th>
	</tr>
  <tr>
    <td>intents</td>
    <td>GROUP_MEMBER_EVENT (1&lt;&lt;24)</td>
	</tr>
  <tr>
    <td>事件类型</td>
    <td>GROUP_MEMBER_REMOVE</td>
	</tr>
	<tr>
    <td>触发场景</td>
    <td>群成员退出或被移出群聊时触发</td>
	</tr>
  <tr>
    <td>权限要求</td>
    <td>暂无</td>
	</tr>
	<tr>
    <td>推送方式</td>
    <td>Websocket</td>
	</tr>
</table>

- **事件字段**

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| timestamp | int | 事件时间戳（Unix 秒） |
| group_openid | string | 群 OpenID |
| union_group_openid | string | 群的统一 OpenID，可能为空 |
| member_openid | string | 退出成员的 OpenID |
| union_openid | string | 成员的统一 OpenID，可能为空 |
| user_openid | string | 部分事件可能携带的用户 OpenID，本次实际事件未携带 |

- **事件示例**

```json
{
  "timestamp": 1794629040,
  "group_openid": "30BC011D1946A8C83C95DB2584AC78B5",
  "member_openid": "91D4608F75F54E72A42558A7525F89FA",
  "union_group_openid": "30BC011D1946A8C83C95DB2584AC78B5",
  "union_openid": "91D4608F75F54E72A42558A7525F89FA"
}
```

## 用户申请加群

机器人是群管理员时，用户申请加群会触发此事件。

- **基本概况**

| **项目** | **值** |
| --- | --- |
| intents | `1<<25` |
| 事件类型 | `GROUP_JOIN_REQUEST` |
| 触发场景 | 用户主动申请入群、被其他成员邀请入群或自动审批通过 |
| 权限要求 | 机器人必须是群管理员 |

- **事件字段**

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| group_openid | string | 群 OpenID |
| join_request_id | string | 申请 ID，审批接口需要回传 |
| risk_tips | string | 安全提示语；可疑消息返回 `warning_tips`，普通消息命中安全规则时返回 `top_tips` |
| union_openid | string | 用户在应用或开放平台下的统一标识，如有 |
| member_openid | string | 申请人的 openid |
| username | string | 申请人昵称 |
| apply_at | string | 申请时间戳，RFC3339 格式 |
| apply_source | string | `self_apply` 主动申请，`invited` 被邀请 |
| invited_by | string | 邀请人的 openid，仅 `apply_source=invited` 时有效 |
| bot | bool | 是否为机器人账号 |
| verify_info | VerifyInfo | 用户入群验证信息 |
| auto_approved | AutoApproved | 自动审批通过的扩展信息，仅自动通过事件携带 |

- **VerifyInfo**

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| method | string | 验证方式：`verify_message` 或 `admin_review_qa` |
| verify_message | string | 验证消息内容，仅 `method=verify_message` 时可能携带 |
| review_qa_list | ReviewQA[] | 管理员问答列表，仅 `method=admin_review_qa` 时可能携带 |

- **ReviewQA**

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| question | string | 管理员设置的问题 |
| answer | string | 申请人填写的答案 |

- **AutoApproved**

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| strategy_id | string | 自动审批通过所命中的策略 ID |

- **事件示例**

```json
{
  "group_openid": "GROUP_OPENID",
  "join_request_id": "JOIN_REQUEST_ID",
  "member_openid": "MEMBER_OPENID",
  "username": "申请人昵称",
  "apply_at": "2026-08-05T17:32:52+08:00",
  "apply_source": "self_apply",
  "verify_info": {
    "method": "verify_message",
    "verify_message": "验证消息"
  },
  "auto_approved": {
    "strategy_id": "st_7c0b77d442"
  }
}
```

## 机器人主动消息开关变更

群主或管理员开启或关闭机器人主动消息能力时触发。

- **基本概况**

| **项目** | **值** |
| --- | --- |
| intents | `1<<25` |
| 事件类型 | `GROUP_BOT_PROACTIVE_MSG_CHANGE` |
| 触发场景 | 群主或管理员开启或关闭机器人主动消息能力时触发 |

- **事件字段**

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| timestamp | int | 事件时间戳（秒） |
| group_openid | string | 群 openid |
| bot_openid | string | 机器人 openid |
| op_member_openid | string | 操作者 openid |
| allow_proactive_msg | bool | 变更后是否允许主动消息 |
| previous_allow_proactive_msg | bool | 变更前是否允许主动消息 |

- **事件示例**

```json
{
  "timestamp": 1796119332,
  "group_openid": "C9E1A2F3B4D5E6F7A8B9C0D1E2F3A4B5",
  "bot_openid": "A1B2C3D4E5F6A1B2C3D4E5F6A1B2C3D4",
  "op_member_openid": "E7F8A9B0C1D2E3F4A5B6C7D8E9F0A1B2",
  "allow_proactive_msg": false,
  "previous_allow_proactive_msg": true
}
```

## 机器人接收消息范围变更

机器人的消息接收范围发生变化时触发。

- **基本概况**

| **项目** | **值** |
| --- | --- |
| intents | `1<<25` |
| 事件类型 | `GROUP_BOT_RECV_SCOPE_CHANGE` |
| 触发场景 | 机器人的消息接收范围发生变化时触发 |

- **事件字段**

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| timestamp | int | 事件时间戳（Unix 秒） |
| group_openid | string | 群 OpenID |
| bot_openid | string | 机器人 OpenID |
| op_member_openid | string | 操作者 OpenID |
| recv_msg_setting | string | 变更后：`all` / `only_mention` / `mention_and_context` |
| previous_recv_msg_setting | string | 变更前 |

- **事件示例**

```json
{
  "timestamp": 1796119332,
  "group_openid": "C9E1A2F3B4D5E6F7A8B9C0D1E2F3A4B5",
  "bot_openid": "A1B2C3D4E5F6A1B2C3D4E5F6A1B2C3D4",
  "op_member_openid": "E7F8A9B0C1D2E3F4A5B6C7D8E9F0A1B2",
  "recv_msg_setting": "all",
  "previous_recv_msg_setting": "only_mention"
}
```

## 群成员角色变更

机器人在群内的角色发生变化（被设为管理员或取消管理员）时触发；被设为管理员时携带当前管理员权限快照。

- **基本概况**

| **项目** | **值** |
| --- | --- |
| intents | `1<<25` |
| 事件类型 | `GROUP_MEMBER_ROLE_CHANGE` |
| 触发场景 | 机器人在群内的角色发生变化（被设为管理员或取消管理员）时触发 |

- **事件字段**

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| timestamp | int | 事件时间戳（Unix 秒） |
| group_openid | string | 群 OpenID |
| member_openid | string | 被变更成员的 openid |
| op_member_openid | string | 操作者 openid |
| member_role | string | 变更后角色：`member` / `admin` / `owner` |
| previous_member_role | string | 变更前角色 |
| admin_permissions | BotPermissionItem[] | 当前管理员权限快照（查询失败时为空） |

- **BotPermissionItem**

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| permission | string | 权限项：`remove_member` / `recall_others_message` / `at_all_members` |
| group_authorized | bool | 群主是否授权机器人使用该项 |

- **事件示例**

```json
{
  "timestamp": 1796119332,
  "group_openid": "C9E1A2F3B4D5E6F7A8B9C0D1E2F3A4B5",
  "member_openid": "A1B2C3D4E5F6A1B2C3D4E5F6A1B2C3D4",
  "op_member_openid": "E7F8A9B0C1D2E3F4A5B6C7D8E9F0A1B2",
  "member_role": "admin",
  "previous_member_role": "member",
  "admin_permissions": [
    {
      "permission": "remove_member",
      "group_authorized": true
    },
    {
      "permission": "recall_others_message",
      "group_authorized": true
    },
    {
      "permission": "at_all_members",
      "group_authorized": false
    }
  ]
}
```

## 机器人管理员权限变更

群管理修改机器人的管理员权限项时触发，一次操作修改的多项权限在同一事件内下发。

- **基本概况**

| **项目** | **值** |
| --- | --- |
| intents | `1<<25` |
| 事件类型 | `GROUP_BOT_PERMISSION_CHANGE` |
| 触发场景 | 群管理修改机器人的管理员权限项时触发，一次操作修改的多项权限在同一事件内下发 |

- **事件字段**

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| timestamp | int | 事件时间戳（Unix 秒） |
| group_openid | string | 群 OpenID |
| bot_openid | string | 机器人 OpenID |
| op_member_openid | string | 操作者 OpenID |
| changes | BotPermissionChangeItem[] | 本次变更的权限项 |

- **BotPermissionChangeItem**

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| permission | string | `remove_member` / `recall_others_message` / `at_all_members`（与查询接口 permission 同一套） |
| enabled | bool | 变更后是否开启 |

- **事件示例**

```json
{
  "timestamp": 1796119332,
  "group_openid": "C9E1A2F3B4D5E6F7A8B9C0D1E2F3A4B5",
  "bot_openid": "A1B2C3D4E5F6A1B2C3D4E5F6A1B2C3D4",
  "op_member_openid": "E7F8A9B0C1D2E3F4A5B6C7D8E9F0A1B2",
  "changes": [
    {
      "permission": "recall_others_message",
      "enabled": true
    }
  ]
}
```
