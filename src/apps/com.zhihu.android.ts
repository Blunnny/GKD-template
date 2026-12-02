import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.zhihu.android', // 应用包名
  name: '知乎', // 应用名称
  // 组属性，一个应用可以有多个分组
  groups: [
    {
      key: 0, // 组ID
      name: '开屏广告', // 分组名称
      desc: '尝试点击右上角跳过按钮', // 组描述，无实际意义
      // 每条规则都是一个选择器。GKD 会不断读取当前屏幕的控件树（无障碍节点），找到符合条件的控件后自动点击它。
      rules: [
        {
          name: '通用跳过文案', // 规则名称
          matches: '[text*="跳过"]', // 选择器，匹配包含“跳过”的文案
        },
      ],
    },
  ],
});
