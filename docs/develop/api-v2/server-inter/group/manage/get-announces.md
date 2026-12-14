# 查询群公告列表

分页查询群公告列表。

- **请求**

<table>
	<tr>
	  <th colspan="2">基本</th>
	</tr>
	<tr>
    <td>HTTP URL</td>
    <td>/v2/groups/{group_openid}/announces</td>
	</tr>
	<tr>
    <td>HTTP Method</td>
    <td>GET</td>
	</tr>
	<tr>
    <td>接口频率限制</td>
    <td>30 QPS</td>
	</tr>
</table>

- **路径参数**

| **属性** | **类型** | **必填** | **说明** |
| --- | --- | --- | --- |
| group_openid | string | 是 | 群 OpenID |

- **请求体**

| **属性** | **类型** | **必填** | **说明** |
| --- | --- | --- | --- |
| cursor | string | 否 | 分页游标，首页传空 |
| limit | int | 否 | 单页数量，默认 10，最大 50 |

- **返回参数**

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| announces | GroupAnnouncement[] | 公告与入群须知合并列表，按时间倒序；入群须知仅在首页出现且排在最前 |
| next_cursor | string | 下一页游标，空表示没有更多 |

- **GroupAnnouncement**

| **属性** | **类型** | **说明** |
| --- | --- | --- |
| content | string | 内容 |
| publish_time | string | 发布时间，RFC3339 格式 |
| pinned | bool | 是否置顶（入群须知恒为 `false`） |
| publisher_openid | string | 发布人 openid |
| publisher_name | string | 发布人昵称 |
| read_count | int | 已读人数（入群须知恒为 0） |
| images | string[] | 图片 URL 列表 |
| type | string | 类型：`announcement` 公告、`instruction` 入群须知 |

- **请求示例**

```http
GET /v2/groups/3E5D8A1F7B2C9E4D6A0F1B3C5D7E9F2A/announces?cursor=&limit=10
```

- **响应示例**

```json
{
  "announces": [
    {
      "content": "入群须知测试",
      "publish_time": "2026-12-03T16:20:34+08:00",
      "pinned": false,
      "publisher_openid": "B5D2C8A1E4F6A2C8D0E2F4A6B8C0D2E4",
      "publisher_name": "abcdef",
      "read_count": 0,
      "images": [],
      "type": "instruction"
    },
    {
      "content": "公告测试",
      "publish_time": "2026-12-03T16:31:08+08:00",
      "pinned": true,
      "publisher_openid": "B5D2C8A1E4F6A2C8D0E2F4A6B8C0D2E4",
      "publisher_name": "xxx",
      "read_count": 2,
      "images": [
        "https://gdynamic.qpic.cn/gdynamic/fPbP01GTfeHw2iaJTNckH61SxZ3wMHCSKERzS5LjGRGw/628"
      ],
      "type": "announcement"
    }
  ],
  "next_cursor": ""
}
```
