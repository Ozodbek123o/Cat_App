import CatCard from '../CatCard/CatCard'
import { TEXTS } from '../../constants/texts'

export default function CatSection({
	title,
	count,
	items,
	emptyText,
	clearLabel,
	onClear,
}) {
	return (
		<section className='cats-section'>
			<div className='section-top'>
				<div>
					<h2>{title}</h2>
					<span className='count'>
						{count} {TEXTS.items}
					</span>
				</div>

				<button className='clear-btn' onClick={onClear}>
					{clearLabel}
				</button>
			</div>

			<div className='cats-grid'>
				{items.length > 0 ? (
					items.map(item => (
						<CatCard key={item.id} imageUrl={item.url} altText={title} />
					))
				) : (
					<p className='empty-text'>{emptyText}</p>
				)}
			</div>
		</section>
	)
}