const tableBody = document.querySelector('.table-body')


async function getStudents(url) {
    const res = await fetch(url);
    const data = await res.json();


    if (data) {
        data.map((student , index) => {
            tableBody.innerHTML += `
        <tr class="align-middle">
                    <th scope="row">${index+1}</th>
                    <td>${student.name}</td>
                    <td>${student.age}</td>
                    <td>${student.group}</td>
                    <td>
                        <button class="btn btn-primary">
                            <i class="bi bi-pencil"></i>
                        </button>

                         <button class="btn btn-danger">
                            <i class="bi bi-trash"></i>
                        </button>
                    </td>
        </tr>
        `
        })
    }

}

getStudents('http://localhost:3000/students');