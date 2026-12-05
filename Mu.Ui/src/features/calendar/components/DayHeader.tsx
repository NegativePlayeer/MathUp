import { format, isToday } from 'date-fns';
import { pl } from 'date-fns/locale';

interface Props {
	days: Date[];
}

export default function DayHeader({
	days,
}: Props) {
	return (
		<>
			{days.map((day) => (
				<div
					className="flex flex-col p-2 border-l border-b sticky top-0 z-10 bg-background"
					key={day.toISOString()}
				>
					<h3 className="text-sm uppercase">
						{format(day, 'EEEEEE', {
							locale: pl,
						})}
					</h3>
					<p
						className={`text-xl font-bold self-start ${isToday(day) && 'grid bg-primary size-8 rounded-full text-primary-foreground place-items-center'}`}
					>
						{format(day, 'd')}
					</p>
				</div>
			))}
		</>
	);
}
