import { GenerationTask } from '@/entities/generation-task'
import { cn } from '@/shared/lib/utils'
import { FileImage, MessageCircle, Music, Play } from 'lucide-react'
import ProgressBar from './ProgressBar'
import StatusBadge from './StatusBadge'
import TaskActions from './TaskActions'

const icon = {
	text: <MessageCircle className='text-[#FF7A3D]' />,
	image: <FileImage className='text-[#FF7A3D]' />,
	video: <Play className='text-[#FF7A3D]' />,
	audio: <Music className='text-[#FF7A3D]' />,
}

export function TaskCard({ task }: { task: GenerationTask }) {
	return (
		<div
			className={cn(
				'max-w-[1200px] border-r-[16px] p-4 flex flex-col gap-3 rounded-md border',
				task.status == 'running' ? 'border border-[#E8542059]' : undefined,
			)}
		>
			<div className='flex gap-4'>
				<div
					style={{
						background: 'linear-gradient(135deg, #3B1A0A 0%, #1A1614 70.72%)',
					}}
					className='p-5 rounded-[12px] flex justify-center items-center w-16 h-16'
				>
					{icon[task.type]}
				</div>

				<div className='w-full flex flex-col'>
					<p className='text-lg font-medium'>{task.title}</p>

					<div className='ml-1 flex items-center'>
						<span className='w-2 h-2 rounded-full bg-[#E85420] mr-2 block' />
						<p className='text-lg font-normal text-neutral-400'>
							{task.modelName}
						</p>

						{Boolean(task.failReason || task.cancelReason) && (
							<>
								<span className='w-1 h-1 rounded-full bg-[#a7a7a7] m-2 block' />
								<p className='text-lg font-normal text-neutral-400'>
									{task.failReason || task.cancelReason}
								</p>
							</>
						)}

						{Boolean(
							task.status !== 'failed' && task.status !== 'canceled',
						) && (
							<>
								<span className='w-1 h-1 rounded-full bg-[#a7a7a7] m-2 block' />
								<p className='text-lg font-normal text-neutral-400'>
									{task.credits} cr
								</p>
							</>
						)}
					</div>
				</div>
			</div>

			{task.status === 'running' && (
				<ProgressBar className='mt-1' progress={task.progress || 0} />
			)}

			<div className='flex justify-between w-full'>
				<div className='flex items-center gap-3'>
					<StatusBadge status={task.status} />
					{task.status === 'running' && (
						<p className='text-[#FF7A3D] text-nowrap'>{task.progress} %</p>
					)}
				</div>

				<TaskActions id={task.id} status={task.status} />
			</div>
		</div>
	)
}
