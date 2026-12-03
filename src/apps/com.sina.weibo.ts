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
          // 推荐插入卡（含 +关注 + 叉号）：左侧可点区 width≈859
          // 普通卡 ∨ 按钮：左侧可点区 width≈940~1037，需排除
          // 同时排除不可见/零宽节点，避免误点到顶栏橘色加号
          matches:
            '@[vid="mblogHeadtitle"][visibleToUser=true][width>100][height<220] > [clickable=true][width<900]',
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
          matches: '[text="对此内容不感兴趣"][visibleToUser=true]',
        },
      ],
    },
  ],
});
