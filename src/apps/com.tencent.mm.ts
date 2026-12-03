import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.tencent.mm',
  name: '微信',
  groups: [
    {
      key: 0,
      name: '朋友圈广告',
      desc: '点击广告下拉框，再选择关闭该广告',
      activityIds: [
        'com.tencent.mm.plugin.sns.ui.improve.ImproveSnsTimelineUI',
        'com.tencent.mm.plugin.sns.ui.SnsTimeLineUI',
      ],
      rules: [
        {
          key: 0,
          name: '点击广告下拉框',
          // 广告账号昵称通常不可点击；「广告」文案不在无障碍树中，需按昵称右侧位置点击
          matches: '[vid="kbq"][clickable=false][visibleToUser=true]',
          action: 'clickCenter',
          position: {
            left: 'width + 130',
            top: 'height / 2',
          },
        },
        {
          key: 1,
          preKeys: [0],
          name: '关闭该广告',
          matches: '[text="关闭该广告"][visibleToUser=true]',
        },
      ],
    },
  ],
});
