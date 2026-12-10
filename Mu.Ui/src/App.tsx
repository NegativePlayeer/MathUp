import { setDefaultOptions } from 'date-fns';
import CalendarPage from './pages/CalendarPage';
import { pl } from 'date-fns/locale';

function App() {
	setDefaultOptions({ locale: pl });

	return <CalendarPage />;
}

export default App;
