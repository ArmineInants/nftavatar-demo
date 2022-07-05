import React from 'react';
import cx from 'classnames';
import range from 'lodash/range';

import { Button } from 'components/common/buttons/Button/Button';
import { ReactComponent as ChevronIcon } from 'static/icons/Chevron_24.svg';
import { ReactComponent as ThreeDotsIcon } from 'static/icons/Pagination/ThreeDotsIcon.svg';

import './Pagination.scss';

interface PaginationProps {
	pageCount: number;
	currentPage: number;
	onPageChange: (pageNumber: number) => void;
	className?: string;
}

interface PaginationItemProps {
	pageNumber: number;
	currentPage: number;
	onPageChange: (pageNumber: number) => void;
}

const PaginationItem: React.FC<PaginationItemProps> = ({
	pageNumber,
	currentPage,
	onPageChange,
}) => {
	return (
		<li className="pagination__item-wrapper">
			<Button
				classNames={['pagination__item', pageNumber === currentPage ? 'active' : '']}
				onClick={() => {
					pageNumber !== currentPage && onPageChange(pageNumber);
				}}
				elevation={false}
				buttonType="dark"
			>
				{pageNumber}
			</Button>
		</li>
	);
};

export const Pagination: React.FC<PaginationProps> = ({
	pageCount,
	currentPage,
	onPageChange,
	className,
}) => {
	const array = range(pageCount).map((_: number, index: number) => index + 1);
	const firstPageNumber = 1;

	const isShowThePage = (pageNumber: number): boolean => {
		if (pageNumber === 1 || pageNumber === pageCount) return false;

		let modifiedCurrentPage = currentPage;
		if (currentPage < 3) modifiedCurrentPage = 3;
		if (currentPage > pageCount - 2) modifiedCurrentPage = pageCount - 2;
		return pageNumber >= modifiedCurrentPage - 2 && pageNumber <= modifiedCurrentPage + 2;
	};

	const isShowDots = (sideOfDots: 'left' | 'right'): boolean => {
		let modifiedCurrentPage = currentPage;
		if (currentPage < 3) modifiedCurrentPage = 3;
		if (currentPage > pageCount - 2) modifiedCurrentPage = pageCount - 2;

		if (sideOfDots === 'left') {
			return modifiedCurrentPage > firstPageNumber + 3;
		} else {
			return modifiedCurrentPage < pageCount - 3;
		}
	};

	return (
		<>
			{pageCount > 1 && (
				<div className={cx('pagination-wrapper', className)}>
					<ul className="pagination">
						<Button
							onClick={() => onPageChange(currentPage - 1)}
							classNames={['pagination__back-button']}
							elevation={false}
							buttonType="dark"
							icon={{
								component: (
									<ChevronIcon className="pagination__back-button__icon" />
								),
								side: 'left',
								gap: 6,
							}}
							disabled={currentPage === firstPageNumber}
						/>
						<PaginationItem
							pageNumber={firstPageNumber}
							currentPage={currentPage}
							onPageChange={onPageChange}
						/>
						{isShowDots('left') && (
							<div className="pagination__dots">
								<ThreeDotsIcon />
							</div>
						)}
						{array.map(
							(pageNumber: number) =>
								isShowThePage(pageNumber) && (
									<PaginationItem
										key={pageNumber}
										pageNumber={pageNumber}
										currentPage={currentPage}
										onPageChange={onPageChange}
									/>
								)
						)}
						{isShowDots('right') && (
							<div className="pagination__dots">
								<ThreeDotsIcon />
							</div>
						)}
						<PaginationItem
							pageNumber={pageCount}
							currentPage={currentPage}
							onPageChange={onPageChange}
						/>
						<Button
							onClick={() => onPageChange(currentPage + firstPageNumber)}
							classNames={['pagination__next-button']}
							elevation={false}
							buttonType="dark"
							icon={{
								component: (
									<ChevronIcon className="pagination__next-button__icon" />
								),
								side: 'left',
								gap: 6,
							}}
							disabled={currentPage === pageCount}
						/>
					</ul>
				</div>
			)}
		</>
	);
};
