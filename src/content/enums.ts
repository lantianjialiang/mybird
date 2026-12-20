// src/content/enums.ts
export const STATUS = ['R', 'S', 'W', 'P'] as const;
// R 留鸟 / S 夏候鸟 / W 冬候鸟 / P 旅鸟（迁徙过境）

export const SIZE = ['xs', 's', 'm', 'l', 'xl'] as const;
// xs ≤11cm（如戴菊） / s 12–17cm（如麻雀） / m 18–30cm（如乌鸫、斑鸠）
// l 31–60cm（如喜鹊、绿头鸭） / xl >60cm（如苍鹭、鹤、天鹅）

export const COLORS = ['黑', '白', '灰', '褐', '棕栗', '黄', '橙', '红', '蓝', '绿'] as const;

export const HABITATS = [
  '城市公园',
  '居民区',
  '农田',
  '林地',
  '山地森林',
  '灌丛',
  '湿地',
  '湖泊水库',
  '河流溪流',
  '滩涂海岸',
  '草原',
  '岩石山坡',
] as const;

export const REGIONS = [
  '北京',
  '天津',
  '河北',
  '山西',
  '内蒙古',
  '辽宁',
  '吉林',
  '黑龙江',
  '山东',
  '陕西',
  '宁夏',
  '甘肃',
  '新疆',
] as const;
