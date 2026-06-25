import { ReactNode, useEffect } from 'react'
import WidgetQueue from '../ui/WidgetQueue'
import { MockTaskEngine } from './queueEngine'
import { useQueue } from './useQueue'

export function QueueProvider({ children }: { children: ReactNode }) {
	const queue = useQueue()

	useEffect(() => {
		MockTaskEngine.start()
		return () => MockTaskEngine.stop()
	}, [])

	return (
		<>
			{Boolean(queue.stats.runningCount) && <WidgetQueue />}
			{children}
		</>
	)
}
