import { firstYearFlowchartStages } from '../data/checklists'

export const checklistItems = firstYearFlowchartStages.flatMap(stage => stage.items)

export function checklistProgress(checked: Record<string, boolean>) {
  const count = checklistItems.filter(item => checked[item.id]).length
  const stage = firstYearFlowchartStages.find(entry => entry.items.some(item => !checked[item.id]))
  const nextItem = stage?.items.find(item => !checked[item.id])
  return { count, total: checklistItems.length, nextItem, stage }
}

export function roadmapPhaseId(roadmapId: string, phase: number) {
  return `roadmap:${roadmapId}:${phase}`
}
