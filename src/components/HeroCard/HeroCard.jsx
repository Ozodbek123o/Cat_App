import Loader from '../Loader/Loader'
import { TEXTS } from '../../constants/texts'

export default function HeroCard({
	cat,
	loading,
	error,
	isLiked,
	isDisliked,
	onLike,
	onDislike,
	onNext,
}) {
	return (
		<section className='hero-card'>
			<div className='image-wrap'>
				{loading ? (
					<Loader />
				) : error ? (
					<div className='loader-box'>
						<p>{error || TEXTS.error}</p>
					</div>
				) : cat ? (
					<img src={cat.url} alt='Random cat' className='main-cat' />
				) : (
					<div className='loader-box'>
						<p>{TEXTS.noCat}</p>
					</div>
				)}
			</div>

			<div className='action-row'>
				<button
					className={`action-btn like-btn ${isLiked ? 'active-like' : ''}`}
					onClick={onLike}
					disabled={isDisliked}
				>
					{TEXTS.like}
				</button>

				<button
					className={`action-btn dislike-btn ${
						isDisliked ? 'active-dislike' : ''
					}`}
					onClick={onDislike}
					disabled={isLiked}
				>
					{TEXTS.dislike}
				</button>
			</div>

			<button className='next-btn' onClick={onNext}>
				{TEXTS.next}
			</button>
		</section>
	)
}