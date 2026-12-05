import type { LessonDto } from '@/api/generated/model';
import DayHeader from './DayHeader';
import HourRows from './HourRows';
import { use, useEffect, useRef } from 'react';

interface Props {
	days: Date[];
	lessons: LessonDto[];
}

export default function Calendar({
	days,
	lessons,
}: Props) {
	const scrollRef =
		useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (scrollRef.current) {
			scrollRef.current.scrollTop = 512;
		}
	}, []);

	return (
		<div
			className="flex-1 min-h-0 overflow-auto border rounded-lg"
			ref={scrollRef}
		>
			<div className="min-w-5xl grid grid-cols-[64px_repeat(7,minmax(0,1fr))] grid-rows-24">
				<div className="border-b sticky top-0 z-10 bg-background" />
				<DayHeader days={days} />
				<HourRows
					days={days}
					lessons={lessons}
				/>
			</div>
		</div>
	);
}
