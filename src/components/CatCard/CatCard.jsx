export default function CatCard({ imageUrl, altText = 'Cat image' }) {
	return (
		<div className='cat-thumb-card'>
			<img src={imageUrl} alt={altText} className='cat-thumb' />
		</div>
	)
}