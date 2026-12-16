import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import Logo from '@/features/common/components/Logo';
import {
	ChevronLeft,
	ChevronRight,
} from 'lucide-react';
import LevelLegend from './LevelLegend';
import { format } from 'date-fns';
import { pl } from 'date-fns/locale';

interface Props {
	days: Date[];
	onAddLesson: () => void;
}

export default function Toolbar({
	days,
	onAddLesson,
}: Props) {
	const weekRange = (weekDays: Date[]) =>
		`${format(weekDays.at(0)!, 'd MMMM', {
			locale: pl,
		})} - ${format(weekDays.at(6)!, 'd MMMM yyyy', { locale: pl })}`;

	return (
		<div className="flex gap-4 items-center">
			<Logo />
			<Separator orientation="vertical" />
			<div className="flex gap-2 items-center">
				<Button onClick={onAddLesson}>
					Zaplanuj zajęcia
				</Button>
				<Button variant="outline" size="sm">
					Dziś
				</Button>
				<Button variant="outline" size="sm">
					<ChevronLeft />
				</Button>
				<Button variant="outline" size="sm">
					<ChevronRight />
				</Button>
			</div>
			<h2 className="text-2xl font-semibold">
				{weekRange(days)}
			</h2>
			<LevelLegend />
		</div>
	);
}
