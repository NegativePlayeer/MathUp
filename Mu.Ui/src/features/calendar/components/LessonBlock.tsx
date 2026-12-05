import type { SubjectLevel } from '@/api/generated/model';
import {
	inactiveStyle,
	subjectLevelConfig,
} from '@/features/common/constants/subjectLevel';
import { getTimeOfDay } from '../utils/dates';
import { format } from 'date-fns';

interface Props {
	hour: Date;
	fullname: string;
	subjectLevel: SubjectLevel;
	isActive: boolean;
}

export default function LessonBlock({
	hour,
	fullname,
	subjectLevel,
	isActive,
}: Props) {
	const subject =
		subjectLevelConfig[subjectLevel];

	const { lessonMinutes } = getTimeOfDay(hour);

	return (
		<div
			className={`${isActive ? subject.blockClassName : inactiveStyle.blockClassName} rounded-md border-l-4 px-2 cursor-pointer mx-1 my-0.5 py-1 overflow-hidden absolute`}
			style={{
				top: `${(lessonMinutes / 60) * 100}%`,
			}}
		>
			<p className="text-xs font-medium">
				{format(hour, 'HH:mm')}
			</p>
			<h3 className="font-semibold text-sm truncate">
				{fullname}
			</h3>
			<h4 className="text-xs truncate">
				{subject.label}
			</h4>
		</div>
	);
}
