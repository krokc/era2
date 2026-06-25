import { useQueue } from '../model/useQueue'

export function QueueStats() {
	const queue = useQueue()

	return (
		<div className='grid max-w-full gap-3 grid-cols-4 max-[740px]:grid-cols-2'>
			<div className='rounded-xl border border-border bg-secondary overflow-hidden p-4'>
				<div className='flex mt-2 items-center mt-2'>
					<span className='w-2 h-2 rounded-full bg-gray-500 mr-2 block' />
					<p className='text-muted-foreground'>В очереди</p>
				</div>

				<p className='text-[28px] font-bold'>{queue.stats.queuedCount}</p>
			</div>

			<div className='rounded-xl border border-border bg-secondary overflow-hidden p-4'>
				<div className='flex mt-2 items-center mt-2'>
					<span className='w-2 h-2 rounded-full bg-[#E85420] mr-2 block' />
					<p className='text-muted-foreground'>Идет</p>
				</div>

				<p className='text-[28px] font-bold'>{queue.stats.runningCount}</p>
			</div>

			<div className='rounded-xl border border-border bg-secondary overflow-hidden p-4'>
				<div className='flex mt-2 items-center mt-2'>
					<span className='w-2 h-2 rounded-full bg-[#34D399] mr-2 block' />
					<p className='text-muted-foreground'>Готово</p>
				</div>

				<p className='text-[28px] font-bold'>{queue.stats.doneCount}</p>
			</div>

			<div className='rounded-xl border border-border bg-secondary overflow-hidden p-4'>
				<div className='flex mt-2 items-center mt-2'>
					<span className='w-2 h-2 rounded-full bg-[#FF6B6B] mr-2 block' />
					<p className='text-muted-foreground'>Ошибка</p>
				</div>

				<p className='text-[28px] font-bold'>{queue.stats.filedCount}</p>
			</div>
		</div>
	)
}
