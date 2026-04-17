import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { userFilterStore } from '@/shared/api/types/stored'

import { FilterModal } from './FilterModal'

export const App = () => {
	const { t } = useTranslation()
	const [isModalOpen, setIsModalOpen] = useState(false)
	const { appliedFilters, setAppliedFilters } = userFilterStore()

	return (
		<section className="w-full h-dvh flex items-center justify-center">
			<div className="flex items-center justify-center gap-6">
				<h1 className="text-4xl text-gray-600 font-bold">
					{t('WinWinTravel frontend test task')}
				</h1>
				<button
					onClick={() => setIsModalOpen(true)}
					className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
				>
					{t('Open filters')}
				</button>
				{appliedFilters.length > 0 && (
					<p className="text-gray-500 whitespace-nowrap">
						{t('Filters applied')}:{' '}
						{appliedFilters.reduce(
							(acc, group) => acc + group.optionsIds.length,
							0
						)}
					</p>
				)}
			</div>

			{isModalOpen && (
				<FilterModal
					initialFilters={appliedFilters}
					onClose={() => setIsModalOpen(false)}
					onApply={newFilters => setAppliedFilters(newFilters)}
				/>
			)}
		</section>
	)
}
