import React, {useState} from "react";
import "./stylesheets/SortTable.css";

/* Functional component TableSort
*param data: an array of objects that can be displayed in a table. A useState variable
*param setData: a useState function to change the value of param data
*param column: the name of the key to sort the values of
*returns a button that sorts the column of table data*/
function TableSort({data, setData, column}) {
    const [ascending, setAscending] = useState(true);   //Allows each button to swap asc-des independently

    const sortTable = () => {
        let dataCopy = [...data];
        dataCopy = dataCopy.sort((a, b) => {
            let result;
            if(column === "Date_Submitted") {   //logic to handle values that are dates
                result = new Date(a.Date_Submitted) - new Date(b.Date_Submitted);
                if(ascending) { return  result}
                else { return result * -1 }
            } else if(column === "Date_Scheduled") {
                result = new Date(a.Date_Scheduled) - new Date(b.Date_Scheduled);
                if(ascending) { return  result}
                else { return result * -1 }
            }else if(column === "Priority" || column === "PM_Frequency") {  //logic that handles numbers
                if (ascending) return a[column] - b[column];
                else return b[column] - a[column];
            } else {                            //logic that handles strings
                if(a[column].toLowerCase() < b[column].toLowerCase()) {
                    result = -1;
                } else{
                    result = 1;
                }
                return ascending ? result * 1 : result * -1;
            }
        });
        setData(dataCopy);
        setAscending(!ascending);   //after button is clicked, swap the direction of next sort
    } 

    let arrowDisplay = ascending ? //If ascending (a to z), use down arrow
    <svg width="1em" height="1em" viewBox="0 0 16 16" className="bi bi-caret-down-fill" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.247 11.14L2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z"/>
    </svg>
    : //If descending order (z to a), use up arrow
    <svg width="1em" height="1em" viewBox="0 0 16 16" className="bi bi-caret-up-fill" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.247 4.86l-4.796 5.481c-.566.647-.106 1.659.753 1.659h9.592a1 1 0 0 0 .753-1.659l-4.796-5.48a1 1 0 0 0-1.506 0z"/>
    </svg> 

    return (
        <button className = "sort-table" onClick = {() => sortTable()}>
            {arrowDisplay}    
        </button>
    )
}

export default TableSort;