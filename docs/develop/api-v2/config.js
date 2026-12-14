module.exports = {
  "linkConst": "/develop/api-v2/",
  "nav": {
    "text": "API文档",
    "link": "/develop/api-v2/"
  },
  "sidebar": {
    "/develop/api-v2/": [
      {
        "title": "起步指南",
        "collapsable": false,
        "sidebarDepth": 2,
        "children": [
          "dev-prepare/getting-started.md",
          "changelog.md"
        ]
      },
      {
        "title": "用户端功能简介",
        "collapsable": false,
        "sidebarDepth": 2,
        "children": [
          "client-func/intro/baseinfo.md",
          "client-func/intro/datacard.md",
          "client-func/intro/find.md"
        ]
      },
      {
        "title": "基础框架须知",
        "collapsable": false,
        "sidebarDepth": 2,
        "children": [
          {
            "title": "接口通信框架",
            "collapsable": false,
            "sidebarDepth": 1,
            "path": "/develop/api-v2/dev-prepare/interface-framework/",
            "children": [
              "dev-prepare/interface-framework/api-use.md",
              "dev-prepare/api-call-guide.md",
              "dev-prepare/interface-framework/event-emit.md"
            ]
          },
          "dev-prepare/unique-id.md",
          {
            "title": "错误与调试",
            "collapsable": false,
            "sidebarDepth": 1,
            "path": "/develop/api-v2/dev-prepare/error-trace/",
            "children": [
              "dev-prepare/error-trace/openapi.md",
              "dev-prepare/error-trace/websocket.md"
            ]
          },
        ]
      },
      {
        "title": "服务端接口",
        "collapsable": false,
        "sidebarDepth": 2,
        "children": [
          {
            "title": "消息相关",
            "collapsable": false,
            "sidebarDepth": 1,
            "path": "/develop/api-v2/server-inter/message/overview.html",
            "children": [
              "server-inter/message/rich-media.md",
              {
                "title": "消息收发",
                "collapsable": true,
                "sidebarDepth": 1,
                "path": "/develop/api-v2/server-inter/message/send-receive/",
                "children": [
                  "server-inter/message/send-receive/send.md",
                  "server-inter/message/send-receive/streaming.md",
                  "server-inter/message/send-receive/rich-media.md",
                  "server-inter/message/send-receive/chunked-upload.md",
                  "server-inter/message/send-receive/reset.md",
                  "server-inter/message/send-receive/event.md",
                ]
              },
              {
                "title": "消息类型",
                "collapsable": true,
                "sidebarDepth": 1,
                "path": "/develop/api-v2/server-inter/message/type/overview.html",
                "children": [
                  "server-inter/message/type/text.md",
                  "server-inter/message/type/rich-text.md",
                  "server-inter/message/type/image.md",
                  "server-inter/message/type/audio.md",
                  "server-inter/message/type/video.md",
                  "server-inter/message/type/file.md",
                  "server-inter/message/type/sticker.md",
                  "server-inter/message/type/ark.md",
                  "server-inter/message/type/embed.md",
                  "server-inter/message/type/card.md",
                  "server-inter/message/material-management.md",
                  "server-inter/message/type/markdown.md",
                  "server-inter/message/type/markdown-extension.md",
                ]
              },
              {
                "title": "消息交互",
                "collapsable": true,
                "sidebarDepth": 1,
                "path": "/develop/api-v2/server-inter/message/trans/overview.html",
                "children": [
                  "server-inter/message/trans/emoji.md",
                  "server-inter/message/trans/text-chain.md",
                  "server-inter/message/trans/msg-btn.md",
                  "server-inter/message/trans/action-bar.md",
                  "server-inter/message/trans/custom-menu.md",
                  "server-inter/message/trans/command-panel.md",
                  "server-inter/message/trans/interaction-type.md",
                  "server-inter/message/trans/interactions-response.md",
                ]
              }
            ],
          },
          {
            "title": "群聊模块",
            "collapsable": false,
            "sidebarDepth": 1,
            "path": "/develop/api-v2/server-inter/group/",
            "children": [
              {
                "title": "群管理",
                "collapsable": true,
                "sidebarDepth": 1,
                "path": "/develop/api-v2/server-inter/group/manage/",
                "children": [
                  "server-inter/group/manage/get-group-info.md",
                  "server-inter/group/manage/get-announces.md",
                  "server-inter/group/manage/get-bot-state.md",
                  "server-inter/group/manage/get-members.md",
                  "server-inter/group/manage/get-member.md",
                  "server-inter/group/manage/remove-members.md",
                  "server-inter/group/manage/member-blacklist.md",
                  "server-inter/group/manage/join-request.md",
                  "server-inter/group/manage/mute.md",
                  "server-inter/group/manage/join-approval-strategy.md",
                  "server-inter/group/manage/event.md",
                ]
              }
            ]
          }, 
          {
            "title": "用户模块",
            "collapsable": false,
            "sidebarDepth": 1,
            "path": "/develop/api-v2/server-inter/user/",
            "children": [
              {
                "title": "用户管理",
                "collapsable": true,
                "sidebarDepth": 1,
                "path": "/develop/api-v2/server-inter/user/manage/",
                "children": [
                  "server-inter/user/share_url.md",
                  "server-inter/user/manage/avatar.md",
                  "server-inter/user/manage/get-user-info.md",
                  "server-inter/user/manage/event.md",
                  "server-inter/user/manage/subscribe-message-status.md",
                ]
              }
            ]

          },
          {
            "title": "频道模块",
            "collapsable": false,
            "sidebarDepth": 1,
            "path": "/develop/api-v2/server-inter/channel/",
            "children": [
              {
                "title": "频道消息",
                "collapsable": true,
                "sidebarDepth": 1,
                "path": "/develop/api-v2/server-inter/channel/message/",
                "children": [
                  "server-inter/channel/message/send.md",
                  "server-inter/channel/message/recall.md",
                  "server-inter/channel/message/format.md",
                  "server-inter/channel/message/event.md",
                  "server-inter/channel/message/dms.md",
                ]
              },
              {
                "title": "频道管理",
                "collapsable": true,
                "sidebarDepth": 1,
                "path": "/develop/api-v2/server-inter/channel/manage/",
                "children": [
                  "server-inter/channel/manage/user/me.md",
                  "server-inter/channel/manage/guild/guilds.md",
                  "server-inter/channel/manage/guild/get_guild.md",
                  "server-inter/channel/manage/channel/get_channels.md",
                  "server-inter/channel/manage/channel/get_channel.md",
                  "server-inter/channel/manage/channel/post_channels.md",
                  "server-inter/channel/manage/channel/patch_channel.md",
                  "server-inter/channel/manage/channel/delete_channel.md",
                  "server-inter/channel/manage/event/guild.md",
                  "server-inter/channel/manage/event/channel.md",
                ]
              },
              {
                "title": "频道成员",
                "collapsable": true,
                "sidebarDepth": 1,
                "path": "/develop/api-v2/server-inter/channel/role/",
                "children": [
                  "server-inter/channel/role/get_online_nums.md",
                  "server-inter/channel/role/member/get_members.md",
                  "server-inter/channel/role/member/get_role_members.md",
                  "server-inter/channel/role/member/get_member.md",
                  "server-inter/channel/role/member/delete_member.md",
                  "server-inter/channel/role/guild_member.md",
                  "server-inter/channel/role/audio_or_live_channel_member.md",
                ]
              },
              {
                "title": "频道身份组与权限管理",
                "collapsable": true,
                "sidebarDepth": 1,
                "path": "/develop/api-v2/server-inter/channel/role-group/",
                "children": [
                  "server-inter/channel/role-group/get_guild_roles.md",
                  "server-inter/channel/role-group/post_guild_role.md",
                  "server-inter/channel/role-group/patch_guild_role.md",
                  "server-inter/channel/role-group/delete_guild_role.md",
                  "server-inter/channel/role-group/put_guild_member_role.md",
                  "server-inter/channel/role-group/delete_guild_member_role.md",
                  "server-inter/channel/role-group/channel_permissions/get_channel_permissions.md",
                  "server-inter/channel/role-group/channel_permissions/put_channel_permissions.md",
                  "server-inter/channel/role-group/channel_permissions/get_channel_roles_permissions.md",
                  "server-inter/channel/role-group/channel_permissions/put_channel_roles_permissions.md",
                ]
              },
              {
                "title": "接口授权管理",
                "collapsable": true,
                "sidebarDepth": 1,
                "path": "/develop/api-v2/server-inter/channel/api_permissions/",
                "children": [
                  "server-inter/channel/api_permissions/get_guild_api_permission.md",
                  "server-inter/channel/api_permissions/post_api_permission_demand.md",
                ]
              },
              {
                "title": "发言管理",
                "collapsable": true,
                "sidebarDepth": 1,
                "path": "/develop/api-v2/server-inter/channel/speak/",
                "children": [
                  "server-inter/channel/speak/setting/message_setting.md",
                  "server-inter/channel/speak/patch_guild_mute.md",
                  "server-inter/channel/speak/patch_guild_member_mute.md",
                  "server-inter/channel/speak/patch_guild_mute_multi_member.md",
                ]
              },
              {
                "title": "内容管理",
                "collapsable": true,
                "sidebarDepth": 1,
                "path": "/develop/api-v2/server-inter/channel/content/",
                "children": [
                  "server-inter/channel/content/announces/post_guild_announces.md",
                  "server-inter/channel/content/announces/delete_guild_announces.md",
                  "server-inter/channel/content/pins/put_pins_message.md",
                  "server-inter/channel/content/pins/delete_pins_message.md",
                  "server-inter/channel/content/pins/get_pins_message.md",
                  "server-inter/channel/content/schedule/get_schedules.md",
                  "server-inter/channel/content/schedule/get_schedule.md",
                  "server-inter/channel/content/schedule/post_schedule.md",
                  "server-inter/channel/content/schedule/patch_schedule.md",
                  "server-inter/channel/content/schedule/delete_schedule.md",
                  "server-inter/channel/content/audio/audio_control.md",
                  "server-inter/channel/content/audio/put_mic.md",
                  "server-inter/channel/content/audio/delete_mic.md",
                  "server-inter/channel/content/forum/get_threads_list.md",
                  "server-inter/channel/content/forum/get_thread.md",
                  "server-inter/channel/content/forum/put_thread.md",
                  "server-inter/channel/content/forum/delete_thread.md",
                  "server-inter/channel/content/forum/forum.md",
                  "server-inter/channel/content/forum/open_forum.md",
                ]
              },
              {
                "title": "小程序相关",
                "collapsable": true,
                "sidebarDepth": 1,
                "path": "/develop/api-v2/server-inter/channel/miniapp/",
                "children": [
                  "server-inter/channel/miniapp/opendata.md",
                  "server-inter/channel/miniapp/interface.md",
                ]
              },
            ]
          }
        ]
      },
    ]
  }
}
