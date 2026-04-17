import { create } from 'zustand'

import { SearchRequestFilter } from './SearchRequest/SearchRequestFilter'

interface FilterState {
	appliedFilters: SearchRequestFilter
	setAppliedFilters: (filters: SearchRequestFilter) => void
}

export const userFilterStore = create<FilterState>(set => ({
	appliedFilters: [],
	setAppliedFilters: filters => set({ appliedFilters: filters })
}))
