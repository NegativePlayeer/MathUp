import DayLabel from './DayLabel';
import HourLabel from './HourLabel';

export default function Calendar() {
	return (
		<div className="flex-1 min-h-0 overflow-auto border rounded-lg">
			<div className="min-w-5xl grid grid-cols-[64px_repeat(7,minmax(0,1fr))] grid-rows-24">
				<div className="border-b sticky top-0 z-10 bg-background" />
				<DayLabel />
				<HourLabel />
			</div>
		</div>
	);
}
