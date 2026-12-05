import { Fragment } from 'react/jsx-runtime';
import LessonBlock from './LessonBlock';
import type { LessonDto } from '@/api/generated/model';
import {
	format,
	isSameHour,
	setHours,
} from 'date-fns';

interface Props {
	days: Date[];
	lessons: LessonDto[];
}

export default function HourRows({
	days,
	lessons,
}: Props) {
	return (
		<>
			{Array.from(
				{ length: 24 },
				(_, i) => i,
			).map((hour) => (
				<Fragment key={hour}>
					<p>
						{hour < 10
							? `0${hour}:00`
							: `${hour}:00`}
					</p>
					{days.map((day) => {
						const hourInDay = setHours(
							day,
							hour,
						);

						const lesson = lessons.find((l) =>
							isSameHour(
								new Date(l.dateOfLesson),
								hourInDay,
							),
						);

						return (
							<div
								className="h-16 border-l border-b"
								key={day.toISOString()}
							>
								{lesson && (
									<LessonBlock
										fullname={
											lesson?.student?.fullname
										}
										hour={format(
											new Date(
												lesson.dateOfLesson,
											),
											'HH:mm',
										)}
										isActive={
											lesson?.student?.isActive
										}
										subjectLevel={
											lesson?.student
												?.subjectLevel
										}
									/>
								)}
							</div>
						);
					})}
				</Fragment>
			))}
		</>
	);
}
