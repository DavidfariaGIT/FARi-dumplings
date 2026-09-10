export async function getRestaurants() {
    try {
        const res = await fetch('http://localhost:8000/gallery')
        if (!res.ok) {
            throw new Error("error fetching restaurants from api")
        }
        const data = await res.json()
        return data.gallery


    } catch (error: unknown) {
        if (error instanceof Error) {
            console.error('unexpected error fetching', error.message)
        }

    }
}

