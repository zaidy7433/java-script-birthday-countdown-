var dob = prompt("Enter your Birthday (YYYY-MM-DD):");

var birthday = new Date(dob);
var today = new Date();

var nextBirthday = new Date(
    today.getFullYear(),
    birthday.getMonth(),
    birthday.getDate()
);

if (isNaN(birthday.getTime())) {

    alert("Invalid Date!");

} else {

    if (nextBirthday < today) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
    }

    var countdown = setInterval(function () {

        var today = new Date();

        var remaining = nextBirthday.getTime() - today.getTime();

        var days = Math.floor(remaining / 86400000);

        var hours = Math.floor(remaining / 3600000) % 24;

        var minutes = Math.floor(remaining / 60000) % 60;

        var seconds = Math.floor(remaining / 1000) % 60;

        if (remaining <= 0) {

            clearInterval(countdown);
            alert("Happy Birthday!");

        } else {

            console.log(days + " Days");
            console.log(hours + " Hours");
            console.log(minutes + " Minutes");
            console.log(seconds + " Seconds");

        }

    }, 1000);
}