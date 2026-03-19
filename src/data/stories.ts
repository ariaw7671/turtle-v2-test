import type { TStory } from '../types/story'

export const STORIES: TStory[] = [
  {
    id: 'story-1',
    title: '深夜电梯',
    difficulty: 'easy',
    surface: '男人每天都坐电梯到18楼，唯独下雨天会在10楼下。',
    bottom: '他是侏儒，平时能按到18楼按钮。下雨天拿伞，手被占用，只能按到10楼。',
  },
  {
    id: 'story-2',
    title: '空白纸条',
    difficulty: 'medium',
    surface: '警察看到一张空白纸条后，立刻逮捕了嫌疑人。',
    bottom: '纸条被隐形墨水书写，加热后出现勒索内容，字迹与嫌疑人一致。',
  },
  {
    id: 'story-3',
    title: '最后一班车',
    difficulty: 'hard',
    surface: '司机按时到站，却发现乘客都不见了。',
    bottom: '途中车祸后司机昏迷，醒来已是次日，车被拖回终点站。',
  },
]
