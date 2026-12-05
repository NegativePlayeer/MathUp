import {
	inactiveStyle,
	subjectLevelConfig,
} from '@/features/common/constants/subjectLevel';

export default function LevelLegend() {
	return (
		<div className="flex gap-4 ml-auto">
			{Object.entries(subjectLevelConfig).map(
				([level, config]) => (
					<div
						className="flex gap-2 items-center"
						key={level}
					>
						<div
							className={`${config.dotClassName} size-2 rounded-full shrink-0`}
						></div>
						<p>{config.label}</p>
					</div>
				),
			)}
			<div className="flex gap-2 items-center">
				<div
					className={`${inactiveStyle.dotClassName} size-2 rounded-full shrink-0`}
				></div>
				<p>{inactiveStyle.label}</p>
			</div>
		</div>
	);
}
