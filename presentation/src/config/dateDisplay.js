const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const displayDate = (date) => {
    let myDate = new Date(date);
    return months[myDate.getMonth()].concat(" ", myDate.getDate(), ", ", myDate.getFullYear());
}

export const formDate = (date) => {
    let myDate = new Date(date);
    let year = myDate.getFullYear();
    let month = (myDate.getMonth() + 1).toString();
    if(month.length < 2) {
        month = "0".concat(month);
    }
    let day = (myDate.getDate()).toString();
    if(day.length < 2) {
        day = "0".concat(day);
    }
    return year + "-".concat(month, "-", day);
}

export const diffFromToday = (date) => {
    const today = new Date();   //Caputure the current date
    const givenDate = new Date(date);
    let diffTime = givenDate.getTime() - today.getTime();    //capture the milisecond difference
    return diffTime/ (1000 * 60 * 60 * 24); //return the day difference by converting the milisecond difference
}