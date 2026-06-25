import {
	EmptyState,
	QueueStats,
	QueueToolbar,
	TaskCard,
	TaskRow,
	useMediaQuery,
	useQueue,
} from '@/features/generation-queue'

export function GenerationQueue() {
	const queue = useQueue()
	const isDesktop = useMediaQuery('(min-width: 740px)')

	return (
		<div className='flex justify-center w-full'>
			<div className='max-w-[1120px] mt-10 flex flex-col gap-6 mb-25 px-5'>
				<div className='flex justify-between'>
					<div>
						<h3 className='text-3xl font-bold mb-1'>Очередь генерации</h3>
						<p className='text-base text-muted-foreground'>
							Создавайте контент и тренды на базе лучших ИИ
						</p>
					</div>

					<div>
						<button
							className='border px-5 py-3 rounded-xl cursor-pointer'
							onClick={() => queue.actions.clearCompleted()}
						>
							Очистить готовые
						</button>
					</div>
				</div>

				<QueueStats />

				<QueueToolbar />

				<div className='flex flex-col gap-[10px]'>
					{queue.tasks
						.filter(
							task => queue.filter === 'All' || task.status === queue.filter,
						)
						.map(task =>
							isDesktop ? <TaskRow task={task} /> : <TaskCard task={task} />,
						)}
				</div>

				{queue.tasks.length === 0 && <EmptyState />}
			</div>
		</div>
	)
}
