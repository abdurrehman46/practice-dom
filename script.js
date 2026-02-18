function createCard( title, cName, views, monthsOld, duration, thumbnail){
    let viewstr
    if (views<1000000){
        viewstr = views/1000 + "k";
    }
    else if(views>1000000){
        viewstr = views/1000000 + "M";
    }
    else{
        viewstr = views/1000 + "k";
    }
let html = ` <div class="card">
            <div class="image">
                <img src="${thumbnail}" alt="">
            </div>
            <div class="text">
                <h1>${title}</h1>
                <p>${cName}.${views} views . ${monthsOld} months ago </p>
        </div>
        </div>`
        document.querySelecter(".container").innerHTML = document.querySelecter(".container").innerHTML + html

}


createCard("introduction to backend | sigma web dev video #2",
    "codewithharry", 556000, 2, "20:00, https://i.ytimg.com/vi/nXba2-mgn1k/hqdefault.jpg?sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLAPrVzyLHFYcUIk5bv_LXaJrgOztA")