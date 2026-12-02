import Calendar from '@/features/calendar/components/Calendar';
import Toolbar from '@/features/calendar/components/Toolbar';

export default function CalendarPage() {
	return (
		<div className="p-6 flex flex-col gap-2 h-screen">
			<Toolbar />
			<Calendar />
		</div>
	);
}
