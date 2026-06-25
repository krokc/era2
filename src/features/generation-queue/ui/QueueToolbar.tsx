import { cn } from '@/shared/lib/utils'
import { useState } from 'react'
import { useQueue } from '../model/useQueue'

export function QueueToolbar() {
	const [defaultSort, setDefaultSort] = useState(true)
	const {
		filter,
		actions: { setFilterType, sortTasks },
	} = useQueue()

	return (
		<div className='flex gap-9 max-[740px]:gap-2 max-[650px]:flex-col'>
			<div className='flex gap-2 max-[650px]:grid max-[650px]:grid-cols-3'>
				<button
					className={cn(
						'text-nowrap transition-all rounded-xl border border-border bg-secondary px-[14px] py-[8.5px] text-muted-foreground hover:text-white',
						filter === 'All'
							? 'text-white bg-[#E85420]'
							: 'hover:bg-card hover:border-primary/30 cursor-pointer ',
					)}
					onClick={() => setFilterType('All')}
				>
					Все
				</button>

				<button
					className={cn(
						'text-nowrap transition-all rounded-xl border border-border bg-secondary px-[14px] py-[8.5px] text-muted-foreground hover:text-white',
						filter === 'queued'
							? 'text-white bg-[#E85420]'
							: 'hover:bg-card hover:border-primary/30 cursor-pointer ',
					)}
					onClick={() => setFilterType('queued')}
				>
					В очереди
				</button>

				<button
					className={cn(
						'text-nowrap transition-all rounded-xl border border-border bg-secondary px-[14px] py-[8.5px] text-muted-foreground hover:text-white',
						filter === 'running'
							? 'text-white bg-[#E85420]'
							: 'hover:bg-card hover:border-primary/30 cursor-pointer ',
					)}
					onClick={() => setFilterType('running')}
				>
					Идет
				</button>

				<button
					className={cn(
						'text-nowrap transition-all rounded-xl border border-border bg-secondary px-[14px] py-[8.5px] text-muted-foreground hover:text-white',
						filter === 'done'
							? 'text-white bg-[#E85420]'
							: 'hover:bg-card hover:border-primary/30 cursor-pointer ',
					)}
					onClick={() => setFilterType('done')}
				>
					Готово
				</button>
				<button
					className={cn(
						'text-nowrap transition-all rounded-xl border border-border bg-secondary px-[14px] py-[8.5px] text-muted-foreground hover:text-white',
						filter === 'failed'
							? 'text-white bg-[#E85420]'
							: 'hover:bg-card hover:border-primary/30 cursor-pointer ',
					)}
					onClick={() => setFilterType('failed')}
				>
					Ошибка
				</button>
			</div>

			<button
				className='ml-auto text-nowrap cursor-pointer rounded-xl border border-border bg-secondary px-[14px] py-[8.5px] flex items-center'
				onClick={() => {
					defaultSort
						? sortTasks((a, b) => a.cratedAt - b.cratedAt)
						: sortTasks((a, b) => b.cratedAt - a.cratedAt)

					setDefaultSort(prev => !prev)
				}}
			>
				{defaultSort ? <>Сначала новые</> : <>Сначала старые</>}
			</button>
		</div>
	)
}
