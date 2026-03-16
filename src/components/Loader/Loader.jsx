import { TEXTS } from '../../constants/texts'

export default function Loader() {
	return (
		<div className='loader-box'>
			<div className='loader'></div>
			<p>{TEXTS.loading}</p>
		</div>
	)
}