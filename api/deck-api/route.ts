export const routes = {
    resource: '/decks',
    new_deck: '/decks/new_deck',
    new_card: '/decks/new_card',
    get_by_id: (id: number) => `/decks/${id}/cards`,
    update: (id: number) => `/decks/${id}`
}