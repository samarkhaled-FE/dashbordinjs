import { useTable, useSortBy, usePagination } from "react-table";
import { AiOutlineSortAscending, AiOutlineSortDescending,} from "react-icons/ai";
function TableHOC(
  columns,
  data,
  containerClassName,
  heading,
  showPagination=false
) {
  return function HOC() {
    const options = {
      columns,
      data,
      initialState:{
        pageSize:5,
      }
    };

    const {
      getTableBodyProps,
      headerGroups,
      page,
      prepareRow,
      pageCount,
      state:{pageIndex},
      nextPage,
      canNextPage,
      previousPage,
      canPreviousPage
     
    } = useTable(options, useSortBy, usePagination);



    return (
      <div className={containerClassName}>
        <h2 className="heading">{heading}</h2>
        <table className="table" {...getTableBodyProps()}>
          <thead>
            {headerGroups.map((headerGroup) => {
              const { key, ...headerGroupProps } = headerGroup.getHeaderGroupProps();
              return (
                <tr key={key} {...headerGroupProps}>
                  {headerGroup.headers.map((column) => {
                    const { key: columnKey, ...columnProps } = column.getHeaderProps(column.getSortByToggleProps());
                    return (
                      <th key={columnKey} {...columnProps}>
                        {column.render("Header")}
                        {
                          column.isSorted && <span>{column.isSortedDesc? <AiOutlineSortDescending/>  : <AiOutlineSortAscending/> }</span>
                        }
                      </th>
                    );
                  })}
                </tr>
              );
            })}
          </thead>
          <tbody {...getTableBodyProps()}>
            {page.map((row) => {
              prepareRow(row);
              const { key: rowKey, ...rowProps } = row.getRowProps();
              return (
                <tr key={rowKey} {...rowProps}>
                  {row.cells.map((cell) => {
                    const { key: cellKey, ...cellProps } = cell.getCellProps();
                    return (
                      <td key={cellKey} {...cellProps}>
                        {cell.render("Cell")}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
        {
         showPagination && <div className="table_pagination">
          <button disabled={!canPreviousPage} onClick={previousPage}>Prev</button>
          <span>{`${pageIndex+1} Page of ${pageCount}`}</span>
          <button disabled={!canNextPage} onClick={nextPage}>Next</button>
         </div>
        }
      </div>
    );
  };
}
export default TableHOC;
