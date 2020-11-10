const fetch = require('node-fetch');    //Need node fetch to use fetch within node powered backend

/* function notifyForRepair
param repair: an object describing the new repair
Reaches out to text message notification server to notify all employees signed up to receive new repair notifications
*/
const notifyForRepair = (repair) => {
    fetch(`${process.env.API_URL}/api/users`)   //Reach out to user router to get an array of users
    .then(response => response.json()).then(res => {    //change it into a format we can read
        let userArray = res;    //Assign response from server to userArray
        userArray = userArray.filter(user => user.Notifications === true);  //filter out all users who have notifications turned off
        userArray.forEach(user => {
            let result = {
                machine_id : repair.Machine_ID,
                problem : repair.Problem,
                submittee : repair.Submitter,
                date : repair.Date_Submitted,
                phone_number : user.Phone
            }
            fetch(`${process.env.MESSAGING_CONNECTION}`, {
                method : 'POST',
                headers : {'Content-Type' : 'application/json'},
                body : JSON.stringify(result)
            }).then(response => {
                if(response.status === 200) {
                    console.log(`${user.Username} successfully received a text message`);
                } else {
                    console.log(`${user.Username} didn't receive a text message`);
                }
            }).catch(error => console.log(error));
        });
    });
}

module.exports = {notifyForRepair};