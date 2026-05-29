import { useState } from "react";
import search from "/images/all-products/search.png";
import chevrondown from "/images/all-products/chevrondown.svg";
import filter from "/images/all-products/filter.svg";

const FilterBar = ({
  searchQuery,
  onSearchChange,
  searchPlaceholder = "Search",
  filters,
  onFilterChange,
  onClearFilters,
  filterLabels = [],
  filterOptions = {},
  bgColor = "bg-background",
  searchBg = "bg-foreground",
  selectBgLg = "bg-foreground",
  selectBgSm = "bg-foreground",
  embedded = false,
}) => {
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const renderOptions = (label) => {
    const options = filterOptions[label];
    if (!options) return null;
    return options.map((opt) =>
      typeof opt === "object" && opt.value !== undefined ? (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ) : (
        <option key={opt} value={opt}>
          {opt}
        </option>
      )
    );
  };

  const getFilterKey = (label) => label.toLowerCase().replace(/ /g, "");

  // Layout classes based on embedded mode
  const wrapperClass = embedded
    ? "flex flex-col gap-2 md:gap-3 mb-3 md:mb-4"
    : `flex flex-col p-2 md:p-3 items-start gap-2 md:gap-3 self-stretch rounded-xl md:rounded-2xl ${bgColor}`;

  const lgSearchWidth = embedded
    ? "w-full max-w-xs"
    : "lg:w-48 xl:w-82";

  const lgFilterItemClass = embedded
    ? "flex-1 min-w-35 max-w-45"
    : "flex-1 min-w-auto";

  const mdFilterWidth = embedded
    ? "md:w-[calc(50%-0.375rem)]"
    : "md:w-[calc(33.333%-0.5rem)]";

  const mdClearWidth = embedded
    ? "w-[calc(50%-0.375rem)]"
    : "w-[calc(16%-0.5rem)]";

  return (
    <div className={wrapperClass}>
      {/* Large devices: Search + All filters + Clear in one row */}
      <div className="hidden lg:flex flex-row w-full items-end gap-2 xl:gap-3">
        {/* Search bar */}
        <div className={`relative flex items-center ${lgSearchWidth} rounded-lg ${searchBg} shrink-0`}>
          <span className="flex items-center gap-2 w-full">
            <img
              src={search}
              alt="Search Icon"
              className="w-4 h-4 ml-2"
            />
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="flex-1 pl-2 pr-4 items-center w-full p-1.5 xl:p-2 rounded-md focus:outline-primary font-['Urbanist'] lg:text-sm xl:text-base text-secondary font-normal"
            />
          </span>
        </div>

        {/* All filters inline */}
        {filterLabels.map((label) => {
          const filterKey = getFilterKey(label);
          return (
            <div
              key={label}
              className={`flex flex-col items-start gap-0.5 ${lgFilterItemClass}`}
            >
              <label className="text-text font-['Urbanist'] font-semibold lg:text-sm xl:text-base">
                {label}
              </label>
              <div className="relative flex items-center w-full">
                <select
                  className={`flex p-[6px_12px_6px_16px] xl:p-[8px_16px_8px_20px] items-center w-full rounded-md border border-border focus:outline-primary ${selectBgLg} font-['Urbanist'] lg:text-sm xl:text-base text-accent font-normal appearance-none`}
                  value={filters[filterKey]}
                  onChange={(e) => onFilterChange(filterKey, e.target.value)}
                >
                  <option value="all">All</option>
                  {renderOptions(label)}
                </select>
                <img
                  src={chevrondown}
                  className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  alt="Chevron Down Icon"
                />
              </div>
            </div>
          );
        })}

        {/* Clear button */}
        <button
          className="bg-primary content-center items-center text-center gap-2.5 px-3 xl:px-4 py-1.5 xl:py-2 rounded-lg text-foreground font-['Urbanist'] font-semibold lg:text-sm xl:text-base shrink-0"
          onClick={onClearFilters}
        >
          Clear
        </button>
      </div>

      {/* Small/Medium devices: Search bar - with filter icon */}
      <div className="flex lg:hidden flex-row w-full items-center gap-2">
        <div className={`relative flex items-center flex-1 rounded-lg ${searchBg}`}>
          <img
            src={search}
            alt="Search Icon"
            className="w-3 h-3 md:w-4 md:h-4 absolute left-2 md:left-3 top-1/2 -translate-y-1/2"
          />
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="flex pl-8 md:pl-10 pr-3 md:pr-4 items-center w-full p-1.5 md:p-2 rounded-md focus:outline-primary font-['Urbanist'] lg:text-base md:text-sm text-xs text-secondary font-normal"
          />
        </div>
        <img
          src={filter}
          className="w-6 h-6 cursor-pointer shrink-0 md:hidden"
          alt="Filter Icon"
          onClick={() => setShowMobileFilters((prev) => !prev)}
        />
      </div>

      {/* Filters section - only for small/medium devices, toggled on small */}
      <div
        className={`${
          showMobileFilters ? "flex" : "hidden"
        } md:flex lg:hidden flex-col w-full gap-2 md:gap-3`}
      >
        <div className="flex flex-col md:flex-row lg:flex-row items-start gap-2 md:gap-3 lg:gap-4 w-full flex-wrap">
          {filterLabels.map((label) => {
            const filterKey = getFilterKey(label);
            return (
              <div
                key={label}
                className={`flex items-center gap-2 w-full ${mdFilterWidth} lg:flex-1 lg:min-w-auto shrink-0`}
              >
                <div className="flex flex-col items-start gap-0.5 w-full">
                  <div className="flex items-start gap-2.5">
                    <label className="text-text font-['Urbanist'] font-semibold lg:text-base md:text-sm text-xs">
                      {label}
                    </label>
                  </div>
                  <div className="relative flex items-center w-full">
                    <select
                      className={`flex p-[6px_12px_6px_16px] md:p-[8px_16px_8px_20px] items-center w-full rounded-md border border-border focus:outline-primary ${selectBgSm} font-['Urbanist'] lg:text-base md:text-sm text-xs text-accent font-normal appearance-none`}
                      value={filters[filterKey]}
                      onChange={(e) =>
                        onFilterChange(filterKey, e.target.value)
                      }
                    >
                      <option value="all">All</option>
                      {renderOptions(label)}
                    </select>
                    <img
                      src={chevrondown}
                      className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      alt="Chevron Down Icon"
                    />
                  </div>
                </div>
              </div>
            );
          })}

          {/* Clear button inline for md devices */}
          <div className={`hidden md:flex lg:hidden flex-col items-start gap-0.5 ${mdClearWidth} shrink-0`}>
            <label className="text-transparent font-['Urbanist'] font-semibold md:text-sm text-xs select-none">
              &#8203;
            </label>
            <button
              className="bg-primary content-center items-center text-center gap-2.5 md:p-[8px_20px] rounded-lg text-foreground font-['Urbanist'] font-semibold md:text-sm w-full"
              onClick={onClearFilters}
            >
              Clear
            </button>
          </div>
        </div>

        {/* Clear button full-width for small devices only */}
        <button
          className="md:hidden bg-primary content-center items-center text-center gap-2.5 px-3 py-1.5 rounded-lg text-foreground font-['Urbanist'] font-semibold text-xs w-full"
          onClick={onClearFilters}
        >
          Clear
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
