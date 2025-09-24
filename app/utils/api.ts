export const fetchCharacters = async (page = 1) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/character?page=${page}`);
    if (!res.ok) {
    throw new Error('Failed to fetch characters');
    }
    return res.json();
};