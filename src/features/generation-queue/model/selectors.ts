import { GenerationTask } from '@/entities/generation-task'

export const selectQueueStats = (tasks: GenerationTask[]) => ({
	queuedCount: tasks.filter(task => task.status === 'queued').length,
	runningCount: tasks.filter(task => task.status === 'running').length,
	doneCount: tasks.filter(task => task.status == 'done').length,
	filedCount: tasks.filter(task => task.status == 'failed').length,
})
