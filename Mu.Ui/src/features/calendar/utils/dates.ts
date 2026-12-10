import {
	addDays,
	getHours,
	getMinutes,
	startOfWeek,
} from 'date-fns';

export const getWeekDays = (day: Date) => {
	const startDay = startOfWeek(day);
	const week = [];

	for (let i = 0; i < 7; i++) {
		week.push(addDays(startDay, i));
	}

	return week;
};

export const getTimeOfDay = (
	lessonTime: Date,
) => {
	const lessonMinutes = getMinutes(lessonTime);
	const lessonHour = getHours(lessonTime);

	return { lessonHour, lessonMinutes };
};
