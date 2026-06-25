export type TaskStatus = 'queued' | 'running' | 'failed' | 'canceled' | 'done'

export type GenType = 'text' | 'image' | 'video' | 'audio'

export type FilterType = 'All' | 'queued' | 'running' | 'done' | 'failed'

export interface GenerationTask {
	id: string
	title: string
	type: GenType
	modelName: string
	status: TaskStatus
	credits: number
	cratedAt: number

	progress?: number
	estimatedTime?: number

	executionTime?: number

	failReason?: string

	cancelReason?: string
}
