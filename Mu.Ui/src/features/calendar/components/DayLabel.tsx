import { days } from '../constants/Days';

export default function DayLabel() {
	return (
		<>
			{days.map((value, idx) => (
				<div
					className="flex flex-col p-2 border-l border-b sticky top-0 z-10 bg-background"
					key={value}
				>
					<h3 className="text-sm uppercase">
						{value}
					</h3>
					<p className="text-xl font-bold">
						{idx}
					</p>
				</div>
			))}
		</>
	);
}
