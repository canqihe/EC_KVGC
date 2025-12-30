import { StyleOption, TypographyOption } from './types';

export const VISUAL_STYLES: StyleOption[] = [
  {
    id: 'magazine',
    name: '杂志编辑风格',
    description: '高级、专业、大片感、粗衬线标题、极简留白',
    icon: '📰'
  },
  {
    id: 'watercolor',
    name: '水彩艺术风格',
    description: '温暖、柔和、晕染效果、手绘质感',
    icon: '🎨'
  },
  {
    id: 'tech',
    name: '科技未来风格',
    description: '冷色调、几何图形、数据可视化、蓝光效果',
    icon: '🧬'
  },
  {
    id: 'retro',
    name: '复古胶片风格',
    description: '颗粒质感、暖色调、怀旧氛围、宝丽来边框',
    icon: '🎞️'
  },
  {
    id: 'minimalist',
    name: '极简北欧风格',
    description: '性冷淡、大留白、几何线条、黑白灰',
    icon: '❄️'
  },
  {
    id: 'cyberpunk',
    name: '霓虹赛博风格',
    description: '荧光色、描边发光、未来都市、暗色背景',
    icon: '🌃'
  },
  {
    id: 'organic',
    name: '自然有机风格',
    description: '植物元素、大地色系、手工质感、环保理念',
    icon: '🌿'
  }
];

export const TYPOGRAPHY_STYLES: TypographyOption[] = [
  {
    id: 'magazine_layout',
    name: '杂志风排版',
    description: '粗衬线大标题 + 细线装饰 + 网格对齐',
    icon: 'A'
  },
  {
    id: 'modern_glass',
    name: '现代风排版',
    description: '玻璃拟态卡片 + 半透明背景 + 柔和圆角',
    icon: 'B'
  },
  {
    id: 'luxury_3d',
    name: '奢华风排版',
    description: '3D浮雕文字 + 金属质感 + 光影效果',
    icon: 'C'
  },
  {
    id: 'art_handwritten',
    name: '艺术风排版',
    description: '手写体标注 + 水彩笔触 + 不规则布局',
    icon: 'D'
  },
  {
    id: 'cyber_neon',
    name: '赛博风排版',
    description: '无衬线粗体 + 霓虹描边 + 发光效果',
    icon: 'E'
  },
  {
    id: 'minimal_thin',
    name: '极简风排版',
    description: '极细线条字 + 大量留白 + 精确对齐',
    icon: 'F'
  }
];