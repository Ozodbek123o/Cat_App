import { useEffect, useState } from 'react'
import { getRandomCat } from '../services/catService'

export function useCat() {
	const [cat, setCat] = useState(null)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')

	const fetchCat = async () => {
		try {
			setLoading(true)
			setError('')

			const catData = await getRandomCat()
			setCat(catData)
		} catch (err) {
			setError(err.message || 'Something went wrong')
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		fetchCat()
	}, [])

	return {
		cat,
		loading,
		error,
		fetchCat,
	}
}