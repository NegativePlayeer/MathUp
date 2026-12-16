import { Button } from '@/components/ui/button';
import { Calendar as LessonCalendar } from '@/components/ui/calendar';
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog';
import {
	Field,
	FieldGroup,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@/components/ui/popover';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { useState } from 'react';

interface Props {
	isOpen: boolean;
	onOpenChange: (isOpen: boolean) => void;
}

export function LessonDialog({
	isOpen,
	onOpenChange,
}: Props) {
	const [date, setDate] = useState<Date>();

	return (
		<Dialog
			open={isOpen}
			onOpenChange={onOpenChange}
		>
			<DialogContent>
				<form>
					<DialogHeader className="mb-8">
						<DialogTitle className="text-2xl">
							Zaplanuj zajęcia
						</DialogTitle>
					</DialogHeader>
					<FieldGroup>
						<Field>
							<Label htmlFor="student">
								Uczeń
							</Label>
							<Input
								id="student"
								name="student"
								placeholder="Wpisz lub wyszukaj ucznia..."
							/>
						</Field>
						<Field>
							<Label htmlFor="lessonDate">
								Data zajęć
							</Label>
							<Popover>
								<PopoverTrigger asChild>
									<Button
										variant="outline"
										data-empty={!date}
										className="justify-start"
									>
										<CalendarIcon />
										{date ? (
											format(date, 'PPP')
										) : (
											<span>
												Wybierz datę zajęć
											</span>
										)}
									</Button>
								</PopoverTrigger>
								<PopoverContent>
									<LessonCalendar
										mode="single"
										selected={date}
										onSelect={setDate}
										className="w-auto p-0"
									/>
								</PopoverContent>
							</Popover>
						</Field>
						<Field>
							<Label htmlFor="startTime">
								Godzina rozpoczęcia
							</Label>
							<Input
								id="startTime"
								type="time"
							/>
						</Field>
					</FieldGroup>
				</form>
			</DialogContent>
		</Dialog>
	);
}
