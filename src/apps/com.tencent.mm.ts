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
          // 广告头像 desc 为「xxx的头像」，普通好友多为「头像」
          // 「广告」不在控件树中，需点到卡片右上角（短昵称时不能用 width+N）
          matches: '[vid="od"][desc$="的头像"][visibleToUser=true]',
          action: 'clickCenter',
          position: {
            // 换算后约在屏幕 x=1050（1200 宽设备），对准右上角「广告」下拉
            left: '1200 - left - 150',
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
