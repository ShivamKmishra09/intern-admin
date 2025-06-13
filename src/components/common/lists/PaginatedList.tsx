import { ParsedPaginatedData } from "@/constraints/types/core-types";
import { cn } from "@/lib/utils";
import React, { useEffect, useState, useRef, useCallback } from "react";
import GenericSpinner from "@/components/common/spinners/GenericSpinner";

/**
 * Metadata for pagination state
 */
type PaginationMetadata = {
  /** Current page number (0-based) */
  currentPage: number;
  /** Number of items per page */
  pageSize: number;
  /** Total number of records available */
  totalRecords: number;
  /** Whether there are more pages to load */
  hasNextPage: boolean;
};

/**
 * A generic list component that handles pagination
 * @template T The type of items in the list
 * @param props Component props
 * @param props.renderItem Function to render each item in the list
 * @param props.loadMore Function to load the next page of data
 * @param props.pageSize Number of items per page (default: 10)
 * @param props.loader Optional custom loader component to show while loading more items
 * @param props.className Optional CSS class name
 * @param props.reset Reset the pagination state
 * @param props.emptyComponent Optional component to render when no items are found
 * @param props.loaderClassName Optional CSS class name for the loader container
 * @returns Paginated list component
 */
function PaginatedList<T>({
  renderItem,
  loadMore,
  pageSize = 10,
  loader = <GenericSpinner className="size-10 flex justify-center" />,
  className,
  reset,
  emptyComponent,
  loaderClassName: loaderClassName,
}: {
  renderItem: (item: T) => React.ReactNode;
  loadMore: (page: number, pageSize: number) => Promise<ParsedPaginatedData<T>>;
  pageSize?: number;
  loader?: React.ReactNode;
  className?: string;
  reset?: boolean;
  emptyComponent?: React.ReactNode;
  loaderClassName?: string;
}) {
  /** Default metadata state for pagination */
  const DEFAULT_METADATA: PaginationMetadata = {
    currentPage: 0,
    pageSize,
    totalRecords: 0,
    hasNextPage: true,
  };

  const [metadata, setMetadata] =
    useState<PaginationMetadata>(DEFAULT_METADATA);
  const [data, setData] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const resetRef = useRef<boolean | undefined>(undefined);

  /**
   * Fetches the next page of data if available and not already loading
   * Updates the data and metadata state with new values
   */
  const fetchData = useCallback(async () => {
    if (isLoading || !metadata.hasNextPage) return;

    setIsLoading(true);
    try {
      const { data: newData, metadata: newMetadata } = await loadMore(
        metadata.currentPage + 1,
        pageSize
      );
      setData((cur) => [...cur, ...newData]);
      setMetadata(newMetadata);
    } finally {
      setIsLoading(false);
    }
  }, [
    metadata.currentPage,
    metadata.hasNextPage,
    isLoading,
    loadMore,
    pageSize,
  ]);

  /**
   * Handles scroll events to detect when user reaches end of list
   * Triggers loading of more data when scrolled to bottom
   */
  const handleScroll = useCallback(() => {
    if (isLoading || !metadata.hasNextPage) return;

    const scrollPosition = window.scrollY + window.innerHeight;
    const scrollThreshold = document.documentElement.scrollHeight - 200; // 200px from bottom

    if (scrollPosition > scrollThreshold) {
      fetchData();
    }
  }, [isLoading, metadata.hasNextPage, fetchData]);

  // Setup window scroll listener instead of container
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Handle initial load and reset in a single effect
  useEffect(() => {
    const shouldLoad =
      resetRef.current === undefined || resetRef.current !== reset;

    if (shouldLoad) {
      resetRef.current = reset;

      const loadInitialData = async () => {
        setIsLoading(true);
        try {
          const { data: newData, metadata: newMetadata } = await loadMore(
            1,
            pageSize
          );
          setData(newData);
          setMetadata(newMetadata);
        } finally {
          setIsLoading(false);
        }
      };

      // Handling Initial Data Fetch
      setData([]);
      setMetadata({
        currentPage: 0,
        pageSize,
        totalRecords: 0,
        hasNextPage: true,
      });
      loadInitialData();
    }
  }, [reset, pageSize, loadMore]);

  // State Management Variables
  const hasData = data.length > 0;
  const showEmptyState = !isLoading && !hasData;
  const showNoMoreItems = !isLoading && hasData && !metadata.hasNextPage;

  return (
    <div>
      <div ref={containerRef} className={cn("overflow-y-auto", className)}>
        {data.map((item, index) => (
          <div key={index}>{renderItem(item)}</div>
        ))}
        {isLoading && (
          <div className={cn("col-span-full w-full", loaderClassName)}>
            {loader}
          </div>
        )}
        {showEmptyState &&
          (emptyComponent ? (
            <>{emptyComponent}</>
          ) : (
            <div className="p-4 text-center text-gray-500">No items found.</div>
          ))}
      </div>
      {showNoMoreItems && (
        <div className="p-4 text-center text-gray-500">
          No more items to load.
        </div>
      )}
    </div>
  );
}

export default PaginatedList;
