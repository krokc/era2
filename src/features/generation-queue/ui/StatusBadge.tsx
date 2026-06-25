import { TaskStatus } from '@/entities/generation-task'

function StatusBadge({ status }: { status: TaskStatus }) {
	switch (status) {
		case 'done':
			return (
				<p className='text-nowrap px-[10px] py-[5px] text-sm rounded-sm text-[#34D399] bg-[#10B98122] '>
					Готово
				</p>
			)
		case 'queued':
			return (
				<p className='text-nowrap px-[10px] py-[5px] text-sm rounded-sm text-[#8A7F78] bg-[#1A1514]'>
					В очереди
				</p>
			)
		case 'running':
			return (
				<p className='text-nowrap px-[10px] py-[5px] text-sm rounded-sm text-[#FF7A3D] bg-[#3A1A0A]'>
					Идет
				</p>
			)
		case 'canceled':
			return (
				<p className='text-nowrap px-[10px] py-[5px] text-sm rounded-sm text-[#5A504A] bg-[#1A1514]'>
					Отменено
				</p>
			)
		case 'failed':
			return (
				<p className='text-nowrap px-[10px] py-[5px] text-sm rounded-sm text-[#FF6B6B] bg-[#FF5A5A1F]'>
					Ошибка
				</p>
			)
	}
}

export default StatusBadge
