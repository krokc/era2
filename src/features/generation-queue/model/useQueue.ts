import { useTaskStore } from './queueReducer'
import { selectQueueStats } from './selectors'

export const useQueue = () => {
	const tasks = useTaskStore(state => state.tasks)
	const filter = useTaskStore(state => state.filterType)
	const stats = selectQueueStats(tasks)
	const {
		cancelTask,
		retryTask,
		clearCompleted,
		setFilterType,
		sortTasks,
		removeTask,
	} = useTaskStore()

	return {
		tasks,
		filter,
		stats,
		actions: {
			cancelTask,
			retryTask,
			clearCompleted,
			setFilterType,
			sortTasks,
			removeTask,
		},
	}
}
