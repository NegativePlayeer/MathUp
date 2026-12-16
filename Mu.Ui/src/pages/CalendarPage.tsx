import { useGetLessons } from '@/api/generated';
import Calendar from '@/features/calendar/components/Calendar';
import { LessonDialog } from '@/features/calendar/components/LessonDialog';
import Toolbar from '@/features/calendar/components/Toolbar';
import { getWeekDays } from '@/features/calendar/utils/dates';
import { addDays } from 'date-fns';
import { useState } from 'react';

export default function CalendarPage() {
	const [isOpen, setIsOpen] =
		useState<boolean>(false);

	const days = getWeekDays(new Date());
	const lessons =
		useGetLessons({
			from: days[0].toISOString(),
			to: addDays(days[6], 1).toISOString(),
		}).data?.data ?? [];

	return (
		<div className="p-6 flex flex-col gap-2 h-screen">
			<Toolbar
				days={days}
				onAddLesson={() => setIsOpen(true)}
			/>
			<Calendar days={days} lessons={lessons} />
			<LessonDialog
				isOpen={isOpen}
				onOpenChange={setIsOpen}
			/>
		</div>
	);
}
