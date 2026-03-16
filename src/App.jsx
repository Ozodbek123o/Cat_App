import { useState } from 'react'
import { useCat } from './hooks/useCat'
import { TEXTS } from './constants/texts'
import HeroCard from './components/HeroCard/HeroCard'
import CatSection from './components/CatSection/CatSection'

export default function App() {
	const { cat, loading, error, fetchCat } = useCat()

	const [likedCats, setLikedCats] = useState([])
	const [dislikedCats, setDislikedCats] = useState([])

	const isLiked = likedCats.some(item => item.id === cat?.id)
	const isDisliked = dislikedCats.some(item => item.id === cat?.id)

	const handleLike = () => {
		if (!cat || isDisliked) return

		if (isLiked) {
			setLikedCats(prev => prev.filter(item => item.id !== cat.id))
			return
		}

		setLikedCats(prev => [...prev, cat])
	}

	const handleDislike = () => {
		if (!cat || isLiked) return

		if (isDisliked) {
			setDislikedCats(prev => prev.filter(item => item.id !== cat.id))
			return
		}

		setDislikedCats(prev => [...prev, cat])
	}

	const clearLikes = () => setLikedCats([])
	const clearDislikes = () => setDislikedCats([])

	return (
		<div className='app'>
			<div className='bg-orb orb1'></div>
			<div className='bg-orb orb2'></div>
			<div className='bg-orb orb3'></div>

			<div className='container'>
				<header className='page-header'>
					<h1 className='title'>{TEXTS.title}</h1>
					<p className='subtitle'>{TEXTS.subtitle}</p>
				</header>

				<HeroCard
					cat={cat}
					loading={loading}
					error={error}
					isLiked={isLiked}
					isDisliked={isDisliked}
					onLike={handleLike}
					onDislike={handleDislike}
					onNext={fetchCat}
				/>

				<div className='lists-grid'>
					<CatSection
						title={TEXTS.likedTitle}
						count={likedCats.length}
						items={likedCats}
						emptyText={TEXTS.noLiked}
						clearLabel={TEXTS.clearLikes}
						onClear={clearLikes}
					/>

					<CatSection
						title={TEXTS.dislikedTitle}
						count={dislikedCats.length}
						items={dislikedCats}
						emptyText={TEXTS.noDisliked}
						clearLabel={TEXTS.clearDislikes}
						onClear={clearDislikes}
					/>
				</div>
			</div>
		</div>
	)
}