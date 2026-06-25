import { TaskStatus } from '@/entities/generation-task'
import { MoreHorizontal, MoveDown, RotateCcw, X } from 'lucide-react'
import { useQueue } from '../model/useQueue'

function TaskActions({ id, status }: { id: string; status: TaskStatus }) {
	const {
		actions: { retryTask, cancelTask },
	} = useQueue()
	let res

	if (status === 'done')
		res = (
			<button className='border rounded-sm p-1.5 cursor-pointer'>
				<MoveDown className='text-[#FF7A3D] h-5 w-5' />
			</button>
		)
	else if (status === 'running')
		res = (
			<button className='border rounded-sm cursor-pointer p-1.5'>
				<X className='text-[#8A7F78] h-5 w-5' onClick={() => cancelTask(id)} />
			</button>
		)
	else
		res = (
			<button
				className='border rounded-sm p-1.5 cursor-pointer'
				onClick={() => retryTask(id)}
			>
				<RotateCcw className='text-[#FF7A3D] h-5 w-5' />
			</button>
		)

	return (
		<div className='flex gap-2'>
			{res}
			<button className='border rounded-sm p-1.5 cursor-pointer'>
				<MoreHorizontal className='h-5 w-5 text-[#8A7F78]' />
			</button>
		</div>
	)
}

export default TaskActions
