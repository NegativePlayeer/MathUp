import { useGetLessons } from '@/api/generated';
import Calendar from '@/features/calendar/components/Calendar';
import Toolbar from '@/features/calendar/components/Toolbar';
import { getWeekDays } from '@/features/calendar/utils/dates';

export default function CalendarPage() {
	const days = getWeekDays(new Date());
	const lessons =
		useGetLessons().data?.data ?? [];

	return (
		<div className="p-6 flex flex-col gap-2 h-screen">
			<Toolbar days={days} />
			<Calendar days={days} lessons={lessons} />
		</div>
	);
}
