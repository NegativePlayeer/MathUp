import { useGetLessons } from '@/api/generated';
import Calendar from '@/features/calendar/components/Calendar';
import Toolbar from '@/features/calendar/components/Toolbar';
import { getWeekDays } from '@/features/calendar/utils/dates';
import { addDays } from 'date-fns';

export default function CalendarPage() {
	const days = getWeekDays(new Date());
	const lessons =
		useGetLessons({
			from: days[0].toISOString(),
			to: addDays(days[6], 1).toISOString(),
		}).data?.data ?? [];

	return (
		<div className="p-6 flex flex-col gap-2 h-screen">
			<Toolbar days={days} />
			<Calendar days={days} lessons={lessons} />
		</div>
	);
}
