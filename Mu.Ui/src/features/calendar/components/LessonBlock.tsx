import type { SubjectLevel } from '@/api/generated/model';
import {
	inactiveStyle,
	subjectLevelConfig,
} from '@/features/common/constants/subjectLevel';
import { getWeekDays } from '../utils/dates';

interface Props {
	hour: string;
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
	return (
		<div
			className={`${isActive ? subject.blockClassName : inactiveStyle.blockClassName} rounded-md border-l-4 pl-2 cursor-pointer mx-1 my-0.5 py-1 overflow-hidden`}
		>
			<p className="text-xs font-medium">
				{hour}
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
