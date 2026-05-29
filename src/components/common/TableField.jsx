import React from "react";
import arrowup from "/images/stock/arrowup.svg";
import arrowdown from "/images/stock/arrowdown.svg";

const TableField = ({
  columns = [],
  data = [],
  onRowClick,
  renderActions,
  showMobileView = false,
  minWidth = "900px",
  className = "",
}) => {
  return (
    <div className="w-full overflow-x-auto pb-5">
      <table
        className={`w-full border-collapse transition-opacity duration-300 ${
          showMobileView ? "opacity-10" : "opacity-100"
        } ${className}`}
        style={{
          minWidth:
            typeof window !== "undefined" && window.innerWidth < 768
              ? "100%"
              : minWidth,
          tableLayout: "fixed",
        }}
      >
        <thead className="sticky top-0 z-10 bg-text">
          <tr className="bg-text">
            {columns.map((col) => (
              <th
                key={col.key || col.label}
                className={`text-foreground font-['Urbanist'] font-normal lg:text-base md:text-sm text-xs p-2 md:p-3 text-left border-b border-border ${
                  col.className || ""
                } ${col.hideOnMobile ? "hidden md:table-cell" : ""} ${col.width || ""}`}
                style={{
                  whiteSpace: col.nowrap ? "nowrap" : "normal",
                }}
              >
                <span className="flex items-center gap-1">
                  {col.label}
                  {col.sortable && (
                    <span className="flex flex-col ml-1">
                      <img src={arrowup} alt="up" className="w-2.5 h-2.5" />
                      <img
                        src={arrowdown}
                        alt="down"
                        className="w-2.5 h-2.5 -mt-0.5"
                      />
                    </span>
                  )}
                </span>
              </th>
            ))}
            {renderActions && (
              <th className="hidden md:table-cell text-foreground font-['Urbanist'] font-normal lg:text-base md:text-sm text-xs p-2 md:p-3 text-left border-b border-border lg:w-48 md:w-40 w-36">
                Quick Action
              </th>
            )}
          </tr>
        </thead>

        <tbody>
          {data.map((row, rowIndex) => (
            <tr
              key={row.id || row.no || rowIndex}
              className="bg-background md:cursor-default cursor-pointer hover:md:bg-background hover:bg-slate-50"
              onClick={(e) => onRowClick && onRowClick(row, e)}
            >
              {columns.map((col) => {
                const cellValue = row[col.key];

                return (
                  <td
                    key={`${rowIndex}-${col.key}`}
                    className={`text-text font-['Urbanist'] font-normal lg:text-base md:text-sm text-xs p-1 md:p-2 border-b border-border ${
                      col.hideOnMobile ? "hidden md:table-cell" : ""
                    } ${col.cellClassName || ""} ${col.width || ""}`}
                    style={{
                      whiteSpace: col.nowrap ? "nowrap" : "normal",
                    }}
                  >
                    {col.render
                      ? col.render(cellValue, row, rowIndex)
                      : cellValue}
                  </td>
                );
              })}
              {renderActions && (
                <td className="hidden md:table-cell text-text font-['Urbanist'] font-normal lg:text-base md:text-sm text-xs p-1 md:p-2 border-b border-border relative lg:w-48 md:w-40 w-36">
                  {renderActions(row, rowIndex)}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableField;
