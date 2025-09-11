function getSchooldays() {
    let output = document.getElementById("rawJSON");
    output.innerText = "Clicked";
    var response = JSON.parse(requestHTML(makeURL()));
    let lessons = new Array();
    let schooldays = new Array() 
    response.response.data[0].appointments.forEach(appointment => {
        if (appointment.startTimeSlot == 1) {
            schooldays.push(new Set(lessons));
            lessons = new Array();
        }
        
        if (appointment.appointmentType == "lesson") {
            if (appointment.id != null) {
                lessons.push(appointment.subjects[0])
            }
        }

    });
    schooldays.push(new Set(lessons));
    schooldays.shift()
    
    
    schooldays.forEach(element => {
        element = 0;
    });

    console.log(schooldays)
}

function makeURL() {
    var base = "https://vechtdalcollege.zportal.nl/api/v3/liveschedule?"
    var user = "~me"
    var week = getWeek();
    var access_token = "rlnfea2412kdsqd5vd8eqlcraq";
    
    var url = `${base}student=${user}&week=${week}&access_token=${access_token}`
    return url;
}

function getWeek() {
    var d = new Date();
    var year  = d.getFullYear();
    var januariFirst = new Date(year, 0, 1)
    var today = new Date(year, d.getMonth(), d.getDate());
    var dayOfYear = ((today - januariFirst + 86400000)/86400000);
    var week = Math.ceil((dayOfYear)/7);
    return year + '' + week;
}


function requestHTML(url) {
    var request = new XMLHttpRequest();
    request.open("GET", url, false);
    request.send()
    return request.responseText;
}