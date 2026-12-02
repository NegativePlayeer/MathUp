import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import Logo from '@/features/common/components/Logo';
import {
	ChevronLeft,
	ChevronRight,
} from 'lucide-react';
import LevelLegend from './LevelLegend';

export default function Toolbar() {
	return (
		<div className="flex gap-4 items-center">
			<Logo />
			<Separator orientation="vertical" />
			<div className="flex gap-2">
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
				30 listopada - 6 grudnia 2026r.
			</h2>
			<LevelLegend />
		</div>
	);
}
