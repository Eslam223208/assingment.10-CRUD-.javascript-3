var bookmarkNameInput = document.getElementById("bookmarkName");
var bookmarkURLInput = document.getElementById("bookmarkURL");
var alertMessage = document.getElementById("errorAlert");

var bookmarksList = [];
if(localStorage.getItem("bookmarks") !== null) {
    bookmarksList = JSON.parse(localStorage.getItem("bookmarks"));
    displayBookmarks();
}

function addNewBookmark() {
  if (validateName() && validateURL()) {
    var urlValue = bookmarkURLInput.value;
    if (!urlValue.startsWith("https://") && !urlValue.startsWith("http://")) {
      urlValue = "https://" + urlValue;
    }
    var bookmarks = {
      name: bookmarkNameInput.value,
      url: urlValue,
    };
    bookmarksList.push(bookmarks);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarksList));
    displayBookmarks();
    clearInputs();
    alertMessage.classList.add("d-none"); 
  } else {
    alertMessage.classList.remove("d-none"); 
  }

}


function displayBookmarks(){
    var tableRow = "";
    for(var i=0; i<bookmarksList.length; i++){
        tableRow += 
        ` <tr>
                <td>${i + 1}</td>
                <td>${bookmarksList[i].name}</td>              
                <td>
                  <button class="btn btn-visit pe-2">
                    <a href="${bookmarksList[i].url}" target="_blank" class="text-white text-decoration-none">
                      <i class="fa-solid fa-eye"></i> Visit
                    </a>
                  </button>
                </td>
                <td>
                  <button class="btn btn-delete pe-2" onclick="deleteBookmark(${i})">
                    <i class="fa-solid fa-trash-can"></i> Delete
                  </button>
                </td>
            </tr> `;
    }
    document.getElementById("tableContent").innerHTML = tableRow;
}

function clearInputs(){
   bookmarkNameInput.value = "";
   bookmarkURLInput.value = "";
   bookmarkNameInput.classList.remove("is-valid", "is-invalid");
   bookmarkURLInput.classList.remove("is-valid", "is-invalid");
}

function deleteBookmark(i){
    bookmarksList.splice(i, 1);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarksList));
    displayBookmarks();
}


function validateName(){
    var nameRegex = /^[A-Za-z0-9]{3,}(?:\s+[A-Za-z]+)*$/;

    if(nameRegex.test(bookmarkNameInput.value)){
        bookmarkNameInput.classList.remove("is-invalid");
        bookmarkNameInput.classList.add("is-valid");
        
        return true;
    } else {
        bookmarkNameInput.classList.add("is-invalid");
        bookmarkNameInput.classList.remove("is-valid");
        
        return false;
    }
}

function validateURL(){
    var urlRegex = /^(https?:\/\/)?(www\.)?\w+(\.\w{2,})(:\d{2,5})?(\/\S*)?$/;

    if(urlRegex.test(bookmarkURLInput.value)){
        bookmarkURLInput.classList.remove("is-invalid");
        bookmarkURLInput.classList.add("is-valid");
        return true;
    } else {
        bookmarkURLInput.classList.add("is-invalid");
        bookmarkURLInput.classList.remove("is-valid");
        return false;
    }
}

function closeAlert() {
    alertMessage.classList.add("d-none");
}