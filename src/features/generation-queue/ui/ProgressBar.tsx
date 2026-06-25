function ProgressBar({
	progress,
	className,
}: {
	progress: number
	className?: string
}) {
	return (
		<div
			className={className}
			style={{
				width: '100%',
				height: '5px',
				backgroundColor: '#2A2421',
				borderRadius: '4px',
				overflow: 'hidden',
				position: 'relative',
			}}
		>
			<div
				style={{
					width: `${Math.min(100, Math.max(0, progress))}%`,
					height: '100%',
					background: 'linear-gradient(135deg, #E85421 0%, #FF7A3D 70.72%)',
					borderRadius: '4px',
					transition: 'width 0.3s ease-out',
				}}
			/>
		</div>
	)
}

export default ProgressBar
