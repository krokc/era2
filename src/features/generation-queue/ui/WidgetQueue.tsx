import { GenerationTask } from '@/entities/generation-task'
import { cn } from '@/shared/lib/utils'
import { useNavigate } from '@/shared/routing'
import { GaugeCircle, MoveRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useMediaQuery } from '../lib/useMediaQuery'
import { useQueue } from '../model/useQueue'
import { TaskWidget } from './TaskWidget'

function WidgetQueue() {
	const queue = useQueue()
	const navigate = useNavigate()
	const [queuedTask, setQueuedTask] = useState<GenerationTask>()
	const isDesktop = useMediaQuery('(min-width: 540px)')

	useEffect(() => {
		setQueuedTask(queue.tasks.find(task => task.status === 'queued'))
	}, [queue.tasks])

	return (
		<div
			className={cn(
				'z-100 fixed bottom-5 right-5 w-[330px] h-[255px] border border-[#E8542059] rounded-xl bg-[#1A1614] p-3 max-[540px]:w-9/10 max-[540px]:h-[70px] max-[540px]:rounded-lg',
				!isDesktop ? 'cursor-pointer' : undefined,
			)}
			onClick={e => {
				!isDesktop && navigate('/queue')
				e.stopPropagation()
			}}
		>
			<div className='flex items-center gap-3'>
				<GaugeCircle className='text-[#E85420] ml-3' />

				<div className='ml-1'>
					<h5 className='font-semibold text-[15px]'>Генерации идут</h5>
					<p className='font-normal text-[13px] text-[#8A7F78]'>
						{queue.stats.runningCount + queue.stats.queuedCount} активны
					</p>
				</div>

				{!isDesktop && <MoveRight className='ml-auto text-[#FF7A3D]' />}
			</div>

			{isDesktop && (
				<>
					<div className='mt-2 flex flex-col'>
						{queue.tasks
							.filter(task => task.status === 'running')
							.map(task => (
								<TaskWidget task={task} />
							))}

						{queuedTask && <TaskWidget queued task={queuedTask} />}
					</div>
				</>
			)}

			{isDesktop && (
				<button
					onClick={() => navigate('/queue')}
					className='text-[13px] text-[#FF7A3D] font-medium w-full cursor-pointer absolute bottom-0 py-2 left-0 before:content-[""] before:absolute before:top-0 before:left-0  before:w-full before:h-[2px] before:bg-mauve-800 text-center'
				>
					Открыть очередь
				</button>
			)}
		</div>
	)
}

export default WidgetQueue
