import { Fragment } from 'react/jsx-runtime';
import LessonBlock from './LessonBlock';
import { getWeekDays } from '../utils/dates';

interface Props {
	days: Date[];
}

export default function HourRows({
	days,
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
					{days.map((day, i) => (
						<div
							className="h-16 border-l border-b"
							key={day.toISOString()}
						></div>
					))}
				</Fragment>
			))}
		</>
	);
}
