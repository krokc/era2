import { GenerationTask } from '@/entities/generation-task'
import { useTaskStore } from './queueReducer'

const MAX_CONCURRENT = 2
const TICK_RATE = 500 // мс

const MOCK_ERRORS = [
	'Недостаточно кредитов',
	'Превышено время ожидания',
	'Модель временно недоступна',
]

export class MockTaskEngine {
	private static intervals = new Map<string, NodeJS.Timeout>()
	private static unsubscribe: (() => void) | null = null

	static start() {
		if (this.unsubscribe) return

		this.unsubscribe = useTaskStore.subscribe(state => {
			this.syncQueue(state.tasks)
		})

		this.syncQueue(useTaskStore.getState().tasks)
	}

	static stop() {
		if (this.unsubscribe) {
			this.unsubscribe()
			this.unsubscribe = null
		}
		this.intervals.forEach(clearInterval)
		this.intervals.clear()
	}

	private static syncQueue(tasks: GenerationTask[]) {
		// 1. Очистка интервалов для завершенных/отмененных/удаленных задач
		for (const [id, timer] of this.intervals.entries()) {
			const task = tasks.find(t => t.id === id)
			if (!task || task.status !== 'running') {
				clearInterval(timer)
				this.intervals.delete(id)
			}
		}

		// 2. Гарантированный запуск таймеров для всех задач со статусом running (без дублирования)
		const runningTasks = tasks.filter(t => t.status === 'running')
		runningTasks.forEach(task => {
			if (!this.intervals.has(task.id)) {
				this.startInterval(task)
			}
		})

		// 3. Берем в работу новые задачи, если лимит не исчерпан
		const activeCount = runningTasks.length
		if (activeCount < MAX_CONCURRENT) {
			const availableSlots = MAX_CONCURRENT - activeCount
			const queuedTasks = tasks
				.filter(t => t.status === 'queued')
				.sort((a, b) => a.cratedAt - b.cratedAt)
				.slice(0, availableSlots)

			// Только меняем статус. Триггер subscribe запустит startInterval на следующем цикле
			const { startTask } = useTaskStore.getState()
			queuedTasks.forEach(task => {
				startTask(task.id)
			})
		}
	}

	// Вынесенная изолированная логика интервала
	private static startInterval(task: GenerationTask) {
		const { updateProgress, failTask, completeTask } = useTaskStore.getState()

		const isHeavyMedia = ['video', 'audio'].includes(task.type)
		const stepMin = isHeavyMedia ? 2 : 10
		const stepMax = isHeavyMedia ? 6 : 25

		const willFail = Math.random() < 0.15
		const failAtProgress = willFail ? Math.floor(Math.random() * 70) + 15 : 101
		const startTime = Date.now()

		const timer = setInterval(() => {
			const currentTask = useTaskStore
				.getState()
				.tasks.find(t => t.id === task.id)

			if (!currentTask || currentTask.status !== 'running') {
				clearInterval(timer)
				this.intervals.delete(task.id)
				return
			}

			let nextProgress =
				(currentTask.progress || 0) +
				(Math.floor(Math.random() * (stepMax - stepMin + 1)) + stepMin)

			if (willFail && nextProgress >= failAtProgress) {
				clearInterval(timer)
				this.intervals.delete(task.id)
				failTask(
					task.id,
					MOCK_ERRORS[Math.floor(Math.random() * MOCK_ERRORS.length)],
				)
				return
			}

			if (nextProgress >= 100) {
				clearInterval(timer)
				this.intervals.delete(task.id)
				completeTask(task.id, Math.round((Date.now() - startTime) / 1000))
				return
			}

			updateProgress(task.id, nextProgress)
		}, TICK_RATE)

		this.intervals.set(task.id, timer)
	}
}
