import {
	FilterType,
	GenerationTask,
	mockTasks,
} from '@/entities/generation-task'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface TaskStore {
	tasks: GenerationTask[]
	filterType: FilterType

	// Пользовательские экшены
	retryTask: (id: string) => void
	cancelTask: (id: string, reason?: string) => void
	clearCompleted: () => void
	getCompletedTasks: () => GenerationTask[]
	setFilterType: (type: FilterType) => void
	sortTasks: (f: (a: GenerationTask, b: GenerationTask) => number) => void
	removeTask: (id: string) => void

	// Внутренние экшены (для mock-движка)
	startTask: (id: string) => void
	updateProgress: (id: string, progress: number, estimatedTime?: number) => void
	failTask: (id: string, reason: string) => void
	completeTask: (id: string, executionTime: number) => void
}

export const useTaskStore = create<TaskStore>()(
	persist(
		(set, get) => ({
			tasks: mockTasks,
			filterType: 'All',

			// --- Пользовательские экшены ---
			setFilterType: (type: FilterType) =>
				set(() => ({
					filterType: type,
				})),

			sortTasks: f => {
				set(state => ({
					tasks: state.tasks.sort((a, b) => f(a, b)),
				}))
			},

			removeTask: id =>
				set(state => ({ tasks: state.tasks.filter(t => t.id !== id) })),

			retryTask: id =>
				set(state => ({
					tasks: state.tasks.map(t =>
						t.id === id
							? {
									...t,
									status: 'queued',
									progress: undefined,
									failReason: undefined,
									cancelReason: undefined,
								}
							: t,
					),
				})),

			cancelTask: (id, reason = 'отменено пользователем') =>
				set(state => ({
					tasks: state.tasks.map(t =>
						t.id === id && ['queued', 'running'].includes(t.status)
							? { ...t, status: 'canceled', cancelReason: reason }
							: t,
					),
				})),

			clearCompleted: () =>
				set(state => ({ tasks: state.tasks.filter(t => t.status !== 'done') })),

			getCompletedTasks: () => get().tasks.filter(t => t.status === 'done'),

			// --- Внутренние экшены (Mock Engine) ---
			startTask: id =>
				set(state => ({
					tasks: state.tasks.map(t =>
						t.id === id ? { ...t, status: 'running', progress: 0 } : t,
					),
				})),

			updateProgress: (id, progress, estimatedTime) =>
				set(state => ({
					tasks: state.tasks.map(t =>
						t.id === id ? { ...t, progress, estimatedTime } : t,
					),
				})),

			failTask: (id, failReason) =>
				set(state => ({
					tasks: state.tasks.map(t =>
						t.id === id ? { ...t, status: 'failed', failReason } : t,
					),
				})),

			completeTask: (id, executionTime) =>
				set(state => ({
					tasks: state.tasks.map(t =>
						t.id === id
							? { ...t, status: 'done', executionTime, progress: 100 }
							: t,
					),
				})),
		}),
		{
			name: 'generation-tasks-storage',
			onRehydrateStorage: () => state => {
				if (state) {
					state.tasks = state.tasks.map(task =>
						task.status === 'running'
							? { ...task, status: 'queued', process: undefined }
							: task,
					)
				}
			},
		},
	),
)
