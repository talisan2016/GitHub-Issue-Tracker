function loadModalData(id){
    let url = `https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`
    fetch(url).then(res=>res.json()).then(data=>{
        displayModal(data.data)
    })
}

function displayModal(data){
    const modal = document.getElementById('my_modal_1');
    const modalContent = modal.querySelector('.modal-box');
    modal.showModal();

    let priorityColor = 'bg-red-400 text-white'

    if (data.priority === 'medium') {
        priorityColor = "text-yellow-600 bg-yellow-100"
    }
    else if (data.priority === 'low') {
        priorityColor = "text-gray-500 bg-gray-200"
    }
   let labels=''
data.labels.forEach(label => {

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

      let statusColar = data.status==='open'?'bg-green-400':'bg-violet-700'

    modalContent.innerHTML = `
    <form method="dialog">
        <button class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
    </form>

    <h3 class="text-lg font-bold mb-3">${data.title}</h3>

    <div class="mb-4">
        <span class="p-3 rounded-2xl text-white ${statusColar}">${data.status}</span>
        <span class="text-gray-500 mr-2">${data.status}ed by ${data.assignee}</span>
        <span class="text-gray-500">${data.createdAt}</span>
    </div>
     
    <div>
       ${labels}
    </div>
    <p>${data.description}</p>

    <div class="flex justify-around mt-4">
        <div>
            <h1 class="text-gray-500">Assignee:</h1>
            <h1 class="font-bold">${data.assignee||'none'}</h1>
        </div>

        <div>
            <h1 class="text-gray-500">Priority:</h1>
            <p class="p-3 ${priorityColor} rounded-2xl">${data.priority}</p>
        </div>
    </div>
    <div class="modal-action">
      <form method="dialog">
        <button class="btn bg-blue-600 text-white rounded-2xl">Close</button>
      </form>
    </div>
    `
}