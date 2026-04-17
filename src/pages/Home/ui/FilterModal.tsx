import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { FilterItem, FilterType } from '@/shared/api/types/Filter'
import { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'
import filtersData from '@/shared/temp/filterData.json'

interface Props {
	initialFilters: SearchRequestFilter
	onClose: () => void
	onApply: (filters: SearchRequestFilter) => void
}

export const FilterModal = ({ initialFilters, onClose, onApply }: Props) => {
	const { t } = useTranslation()
	const [tempFilters, setTempFilters] =
		useState<SearchRequestFilter>(initialFilters)
	const [showConfirm, setShowConfirm] = useState(false)

	const filterItems = filtersData.filterItems as FilterItem[]

	const isOptionChecked = (groupId: string, optionId: string): boolean => {
		const group = tempFilters.find(group => group.id === groupId)
		return group?.optionsIds.includes(optionId) ?? false
	}

	const handleCheckboxChange = (groupId: string, optionId: string) => {
		setTempFilters(prev => {
			const existingGroup = prev.find(group => group.id === groupId)

			if (existingGroup) {
				const hasOption = existingGroup.optionsIds.includes(optionId)
				const updatedOptions = hasOption
					? existingGroup.optionsIds.filter(id => id !== optionId)
					: [...existingGroup.optionsIds, optionId]

				if (updatedOptions.length === 0) {
					return prev.filter(group => group.id !== groupId)
				}

				return prev.map(group =>
					group.id === groupId
						? { ...group, optionsIds: updatedOptions }
						: group
				)
			}

			return [
				...prev,
				{ id: groupId, type: FilterType.OPTION, optionsIds: [optionId] }
			]
		})
	}

	const handleApplyClick = () => {
		setShowConfirm(true)
	}

	const handleConfirm = () => {
		onApply(tempFilters)
		onClose()
	}

	const handleCancel = () => {
		setShowConfirm(false)
	}

	return (
		<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
			<div className="bg-white w-full max-w-4xl max-h-[90vh] flex flex-col rounded-lg shadow-xl overflow-hidden">
				<header className="flex-shrink-0 bg-white p-6 border-b flex justify-between items-center">
					<h2 className="text-2xl font-bold">{t('Filter')}</h2>
					<button
						type="button"
						onClick={onClose}
						className="text-3xl leading-none hover:text-gray-500 transition-colors"
					>
						×
					</button>
				</header>

				<div className="flex-1 overflow-y-auto p-6 space-y-10">
					{filterItems.map(category => (
						<div
							key={category.id}
							className="border-b border-gray-100 pb-8 last:border-none"
						>
							<h3 className="text-xl font-bold text-gray-800 mb-2">
								{category.name}
							</h3>
							{category.description && (
								<p className="text-sm text-gray-500 mb-6">
									{category.description}
								</p>
							)}

							<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
								{category.options.map(option => (
									<label
										key={option.id}
										className="flex items-start space-x-3 cursor-pointer group p-2 rounded hover:bg-gray-50 transition-colors"
									>
										<input
											type="checkbox"
											className="w-5 h-5 mt-0.5 rounded border-gray-300 text-orange-600 focus:ring-orange-500 cursor-pointer flex-shrink-0"
											checked={isOptionChecked(category.id, option.id)}
											onChange={() =>
												handleCheckboxChange(category.id, option.id)
											}
										/>
										<div className="flex flex-col">
											<span className="text-sm font-medium text-gray-700 group-hover:text-black transition-colors">
												{option.name}
											</span>
											{option.description && (
												<span className="text-xs text-gray-400 mt-0.5">
													{option.description}
												</span>
											)}
										</div>
									</label>
								))}
							</div>
						</div>
					))}
				</div>

				<footer className="flex-shrink-0 bg-white p-6 border-t">
					<button
						type="button"
						onClick={handleApplyClick}
						className="w-full md:w-auto md:min-w-[200px] mx-auto block bg-orange-600 text-white px-12 py-3 rounded-md font-bold hover:bg-orange-700 transition-colors"
					>
						{t('Apply')}
					</button>
				</footer>
			</div>

			{showConfirm && (
				<div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60]">
					<div className="bg-white p-8 rounded-lg text-center max-w-sm mx-4 shadow-2xl">
						<p className="text-xl mb-6 font-medium text-gray-900">
							{t('Do you want to apply new filter?')}
						</p>
						<div className="flex flex-col space-y-3">
							<button
								type="button"
								onClick={handleConfirm}
								className="bg-orange-600 text-white py-3 rounded font-bold hover:bg-orange-700 transition-colors"
							>
								{t('Apply new filter')}
							</button>
							<button
								type="button"
								onClick={handleCancel}
								className="border border-gray-300 py-3 rounded text-gray-600 hover:bg-gray-50 transition-colors"
							>
								{t('Use old filter')}
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	)
}
