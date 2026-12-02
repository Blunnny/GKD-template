import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.douban.frodo',
  name: '豆瓣',
  groups: [
    {
      key: 0,
      name: '开屏广告',
      desc: '尝试点击右上角跳过按钮',
      rules: [
        {
          name: '通用跳过文案',
          matches: '[text*="跳过"]',
        },
        {
          name: '开屏跳过按钮（按位置点击）',
          matches: '[vid="skip"]',
          action: 'clickCenter',
          position: {
            left: 'right - 150',
            top: 'height * 0.075',
          },
        },
        {
          name: '通用跳过描述',
          matches: '[desc*="跳过"]',
        },
        {
          name: '开屏广告相关文案',
          matches: '[text*="跳过广告"]',
        },
      ],
    },
  ],
});
