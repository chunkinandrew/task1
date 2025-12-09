import { createElement } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

function App() {

	const currentYear = new Date().getFullYear();

	return createElement(
		'div',
		{ className: 'app-wrapper' },

		createElement(
			'div',
			null,
			createElement(
				'a',
				{ href: 'https://vite.dev', target: '_blank', rel: 'noopener noreferrer' },
				createElement('img', { src: viteLogo, className: 'logo', alt: 'Vite logo' })
			),
			createElement(
				'a',
				{ href: 'https://react.dev', target: '_blank', rel: 'noopener noreferrer' },
				createElement('img', { src: reactLogo, className: 'logo react', alt: 'React logo' })
			)
		),

		createElement('h1', null, 'Vite + React'),

		createElement(
			'div',
			{ className: 'card' },
			createElement(
				'p',
				null,
				'This app is now static. Edit ',
				createElement('code', null, 'src/App.jsx'),
				' and save to test HMR'
			)
		),

		createElement(
			'p',
			{ className: 'read-the-docs' },
			'Click on the Vite and React logos to learn more'
		),

		createElement(
			'p',
			{ className: 'footer-year' }, currentYear
		)
	);
}

export default App;
