export async function getRandomCat() {
	const response = await fetch('https://api.thecatapi.com/v1/images/search')

	if (!response.ok) {
		throw new Error('Failed to fetch cat')
	}

	const data = await response.json()
	return data[0]
}