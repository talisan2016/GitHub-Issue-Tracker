let issues = []

function loadIssue() {
    let url = "https://phi-lab-server.vercel.app/api/v1/lab/issues"

    fetch(url)
        .then(res => res.json())
        .then(data => {
            issues = data.data
            displayAllIssue(issues)
        })
}

function displayAllIssue(data) {

    let issueCount = document.getElementById('count-issue')
    issueCount.innerText = data.length
    let issueCardContainer = document.getElementById('issue-card-container')
    issueCardContainer.innerHTML = ""

    data.forEach((element, index) => {

        let img = element.status === 'open'
            ? './assets/Open-Status.png'
            : './assets/Closed- Status .png'

        let borderColor = element.status === 'open'
            ? 'border-t-4 border-green-800'
            : 'border-t-4 border-violet-800'

        let status = "text-red-500 bg-red-100"

        if (element.priority === 'medium') {
            status = "text-yellow-600 bg-yellow-100"
        }
        else if (element.priority === 'low') {
            status = "text-gray-500 bg-gray-200"
        }

        let labels = ""

        element.labels.forEach(label => {

            let labelColor = "border-gray-300 text-gray-500 bg-gray-50"

            if (label.includes('bug')) {
                labelColor = 'border-red-300 text-red-500 bg-red-50'
            }
            else if (label.includes('help')) {
                labelColor = 'border-yellow-400 text-yellow-600 bg-yellow-50'
            }

            labels += `
            <span class="${labelColor} px-3 py-1 border rounded-full text-sm">
                ${label.toUpperCase()}
            </span>`
        })

        issueCardContainer.innerHTML += `
        <div class="bg-white rounded-2xl shadow ${borderColor} p-9 cursor-pointer hover:shadow-lg transition-shadow" onclick="loadModalData(${element.id})">

            <div class="flex justify-between mb-3">
                <img src="${img}" alt="status">
                <p class="${status} p-3 rounded-2xl">${element.priority}</p>
            </div>

            <div>
                <h1 class="font-medium text-[20px]">${element.title}</h1>
                <p class="text-gray-400">${element.description}</p>
            </div>

            <div class="flex flex-wrap gap-2 pb-7 border-b-2 border-gray-300">
                ${labels}
            </div>

            <div class="mt-4">
                <p class="text-gray-600">#${index + 1} by ${element.author}</p>
                <p class="text-gray-600">${element.createdAt}</p>
            </div>

        </div>`
    })
}

function setActive(btn){
    let btn1 = document.querySelectorAll('.filter-btn')
btn1.forEach(b=>{
    b.classList.remove('text-white', 'bg-blue-800')
    b.classList.add('bg-gray-300')
})
 btn.classList.remove("bg-gray-300");
btn.classList.add('text-white', 'bg-blue-800')
}

document.getElementById('all-btn').addEventListener('click',function(){
    setActive(this)
    displayAllIssue(issues)
})

document.getElementById('open-btn').addEventListener('click',function(){
    setActive(this)
    const openIssues = issues.filter(issue => 
        (issue.status || "open").toLowerCase() === "open"
    );
    displayAllIssue(openIssues)
})
document.getElementById('closed-btn').addEventListener('click',function(){
    setActive(this)
    const openIssues = issues.filter(issue => 
        (issue.status || "open").toLowerCase() === "closed"
    );
    displayAllIssue(openIssues)
})



loadIssue()