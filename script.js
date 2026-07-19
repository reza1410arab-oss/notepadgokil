/* =====================================
   NOTEPAD ARAP SCRIPT
===================================== */


const notesContainer = document.getElementById("notesContainer");

const popup = document.getElementById("popup");

const newNote = document.getElementById("newNote");

const closePopup = document.getElementById("closePopup");

const cancelBtn = document.getElementById("cancelBtn");

const saveBtn = document.getElementById("saveBtn");

const searchInput = document.getElementById("searchInput");

const titleInput = document.getElementById("titleInput");

const noteInput = document.getElementById("noteInput");

const totalNote = document.getElementById("totalNote");

const favoriteNote = document.getElementById("favoriteNote");

const lastUpdate = document.getElementById("lastUpdate");



let notes = JSON.parse(localStorage.getItem("notesArap")) || [];

let editId = null;



/* =====================================
   DATE
===================================== */

function getDate(){

    return new Date().toLocaleString(
        "id-ID",
        {
            dateStyle:"medium",
            timeStyle:"short"
        }
    );

}



/* =====================================
   TOAST
===================================== */

function toast(text){

    let box = document.createElement("div");

    box.className="toast";

    box.innerHTML=text;

    document.body.appendChild(box);


    setTimeout(()=>{

        box.remove();

    },2000);

}



/* =====================================
   SAVE LOCAL
===================================== */

function saveLocal(){

    localStorage.setItem(
        "notesArap",
        JSON.stringify(notes)
    );

}



/* =====================================
   POPUP
===================================== */


function openPopup(){

    popup.style.display="flex";

}



function hidePopup(){

    popup.style.display="none";

    titleInput.value="";

    noteInput.value="";

    editId=null;

}



newNote.onclick=openPopup;

closePopup.onclick=hidePopup;

cancelBtn.onclick=hidePopup;



/* =====================================
   SAVE NOTE
===================================== */


saveBtn.onclick=()=>{


    let title = titleInput.value.trim();

    let text = noteInput.value.trim();



    if(!title || !text){

        toast("Lengkapi catatan");

        return;

    }



    if(editId){


        let note = notes.find(
            n=>n.id===editId
        );


        note.title = title;

        note.text = text;

        note.date = getDate();

        note.updated = Date.now();



        toast("Catatan diperbarui");


    }

    else{


        notes.push({

            id:Date.now(),

            title,

            text,

            date:getDate(),

            updated:Date.now(),

            favorite:false

        });


        toast("Catatan tersimpan ⚡");


    }



    saveLocal();

    hidePopup();

    render();


};





/* =====================================
   RENDER
===================================== */


function render(keyword=""){


    notesContainer.innerHTML="";



    let data = notes.filter(note=>{


        return (

            note.title.toLowerCase()
            .includes(keyword.toLowerCase())


            ||

            note.text.toLowerCase()
            .includes(keyword.toLowerCase())

        );


    });



    data.sort(
        (a,b)=>b.favorite-a.favorite
    );





    data.forEach(note=>{


        let card=document.createElement("div");


        card.className="note-card";



        card.innerHTML=`

        <div class="card-header">

            <h2 class="note-title">
                ${note.title}
            </h2>


            <span class="note-date">
                ${note.date}
            </span>


        </div>



        <p class="note-content">
            ${note.text}
        </p>



        <div class="card-footer">


            <button class="editBtn">
            ✏️
            </button>


            <button class="copyBtn" title="Copy Isi Catatan">
📋
</button>


            <button class="favoriteBtn">
            ${note.favorite ? "⭐":"☆"}
            </button>


            <button class="deleteBtn">
            🗑️
            </button>


        </div>

        `;





        card.querySelector(".editBtn")
        .onclick=()=>{


            titleInput.value=note.title;

            noteInput.value=note.text;

            editId=note.id;

            openPopup();


        };







        card.querySelector(".deleteBtn")
        .onclick=()=>{


            notes =
            notes.filter(
                n=>n.id!==note.id
            );


            saveLocal();

            render();


            toast("Catatan dihapus");


        };







       card.querySelector(".copyBtn")
.onclick=()=>{


    navigator.clipboard.writeText(
        note.text
    );


    toast("Isi catatan disalin 📋");


};




        card.querySelector(".favoriteBtn")
        .onclick=()=>{


            note.favorite =
            !note.favorite;


            saveLocal();

            render();


        };





        notesContainer.appendChild(card);



    });



    updateStatus();


}





/* =====================================
   STATUS
===================================== */


function updateStatus(){


    totalNote.textContent =
    notes.length;



    favoriteNote.textContent =

    notes.filter(
        n=>n.favorite
    ).length;





    if(notes.length){


        let latest =

        [...notes].sort(
            (a,b)=>b.updated-a.updated
        )[0];


        lastUpdate.textContent =
        latest.date;


    }

    else{


        lastUpdate.textContent="-";


    }


}






/* =====================================
   SEARCH
===================================== */


searchInput.addEventListener(
"input",
()=>{


    render(
        searchInput.value
    );


});





popup.onclick=(e)=>{


    if(e.target===popup){

        hidePopup();

    }


};





/* =====================================
   START
===================================== */


render();