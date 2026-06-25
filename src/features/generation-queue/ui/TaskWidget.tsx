import { GenerationTask } from '@/entities/generation-task'
import { FileImage, MessageCircle, Music, Play } from 'lucide-react'
import ProgressBar from './ProgressBar'

const icon = {
	text: <MessageCircle className='text-[#FF7A3D]' />,
	image: <FileImage className='text-[#FF7A3D]' />,
	video: <Play className='text-[#FF7A3D]' />,
	audio: <Music className='text-[#FF7A3D]' />,
}

export function TaskWidget({
	task,
	queued = false,
}: {
	task: GenerationTask
	queued?: boolean
}) {
	return (
		<div className='w-full p-2 flex gap-4'>
			<div
				style={{
					background: 'linear-gradient(135deg, #3B1A0A 0%, #1A1614 70.72%)',
				}}
				className='p-2 rounded-[6px] flex justify-center items-center w-8 h-8'
			>
				{icon[task.type]}
			</div>

			<div className='w-full flex flex-col'>
				<p className='text-[12px] leading-[100%] font-medium line-clamp-2'>
					{task.title}
				</p>

				{!queued && (
					<ProgressBar className='mt-1' progress={task.progress || 0} />
				)}
			</div>

			{!queued && (
				<p className='text-[#FF7A3D] font-medium text-[13px] text-nowrap mt-auto mb-auto'>
					{task.progress} %
				</p>
			)}
		</div>
	)
}
