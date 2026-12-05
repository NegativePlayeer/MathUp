import type { SubjectLevel } from '@/api/generated/model';

type LevelStyle = {
	label: string;
	/** Colors of a lesson block: background, left bar, text */
	blockClassName: string;
	/** Color of the legend dot (same as the block's left bar) */
	dotClassName: string;
};

export const subjectLevelConfig: Record<
	SubjectLevel,
	LevelStyle
> = {
	Primary: {
		label: 'Podstawówka',
		blockClassName:
			'bg-level-primary-bg border-level-primary-bar text-level-primary-fg',
		dotClassName: 'bg-level-primary-bar',
	},
	SecondaryStandard: {
		label: 'Szkoła średnia – podstawa',
		blockClassName:
			'bg-level-standard-bg border-level-standard-bar text-level-standard-fg',
		dotClassName: 'bg-level-standard-bar',
	},
	SecondaryAdvanced: {
		label: 'Szkoła średnia – rozszerzenie',
		blockClassName:
			'bg-level-advanced-bg border-level-advanced-bar text-level-advanced-fg',
		dotClassName: 'bg-level-advanced-bar',
	},
};

/** Not a level: used for lessons of a deactivated student and in the legend */
export const inactiveStyle: LevelStyle = {
	label: 'Nieaktywny',
	blockClassName:
		'bg-inactive-bg border-inactive-bar text-inactive-fg',
	dotClassName: 'bg-inactive-bar',
};
