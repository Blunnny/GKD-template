import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.sina.weibo',
  name: '微博',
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
      ],
    },
    {
      key: 1,
      name: '信息流推荐-不感兴趣',
      desc: '点击卡片右上角叉号，再选择对此内容不感兴趣',
      rules: [
        {
          key: 0,
          name: '点击卡片右上角叉号',
          // 推荐插入卡片左侧可点区域更窄（含 +关注），以此区分普通卡片的 ∨ 按钮
          matches: '@[vid="mblogHeadtitle"] > [clickable=true][right<950]',
          action: 'clickCenter',
          position: {
            left: 'width - 70',
            top: 'height / 2',
          },
        },
        {
          key: 1,
          preKeys: [0],
          name: '选择对此内容不感兴趣',
          matches: '[text="对此内容不感兴趣"]',
        },
      ],
    },
  ],
});
