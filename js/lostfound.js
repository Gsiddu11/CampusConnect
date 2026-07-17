/*=====================================
        LOST & FOUND MODULE
======================================*/

let items = JSON.parse(localStorage.getItem("items")) || [];

let editItemId = null;

const itemName = document.getElementById("itemName");
const itemType = document.getElementById("itemType");
const itemLocation = document.getElementById("itemLocation");
const contact = document.getElementById("contact");
const itemDescription = document.getElementById("itemDescription");

const saveItem = document.getElementById("saveItem");

const itemContainer = document.getElementById("itemContainer");

displayItems();

/*==============================
        SAVE ITEM
===============================*/

saveItem.addEventListener("click",()=>{

if(itemName.value==="" ||

itemLocation.value==="" ||

contact.value===""){

alert("Fill all fields");

return;

}

if(editItemId===null){

items.push({

id:Date.now(),

name:itemName.value,

type:itemType.value,

location:itemLocation.value,

contact:contact.value,

description:itemDescription.value,

status:"Open"

});

}else{

items=items.map(item=>{

if(item.id===editItemId){

item.name=itemName.value;

item.type=itemType.value;

item.location=itemLocation.value;

item.contact=contact.value;

item.description=itemDescription.value;

}

return item;

});

editItemId=null;

saveItem.innerHTML="Submit";

}

localStorage.setItem(

"items",

JSON.stringify(items)

);

clearForm();

displayItems();

});

/*=====================================
        DISPLAY ITEMS
======================================*/

function displayItems(){

    itemContainer.innerHTML = "";

    items.forEach(item=>{

        itemContainer.innerHTML += `

        <div class="lost-card">

            <div class="lost-header">

                <h3>${item.name}</h3>

                <span class="${item.type.toLowerCase()}">

                    ${item.type}

                </span>

            </div>

            <p>

                <i class="fa-solid fa-location-dot"></i>

                ${item.location}

            </p>

            <p>

                ${item.description}

            </p>

            <p>

                <i class="fa-solid fa-phone"></i>

                ${item.contact}

            </p>

            <p>

                Status :

                <strong>${item.status}</strong>

            </p>

            <div class="lost-buttons">

                <button onclick="editItem(${item.id})">

                    ✏ Edit

                </button>

                <button onclick="deleteItem(${item.id})">

                    🗑 Delete

                </button>

                <button onclick="markReturned(${item.id})">

                    ✅ Returned

                </button>

                <button onclick="contactOwner('${item.contact}')">

                    📞 Contact

                </button>

            </div>

        </div>

        `;

    });

}

/*=====================================
        DELETE ITEM
======================================*/

function deleteItem(id){

    if(confirm("Delete this item?")){

        items = items.filter(item=>item.id!==id);

        localStorage.setItem("items",JSON.stringify(items));

        displayItems();

        showToast("🗑 Item Deleted");

    }

}

/*=====================================
        EDIT ITEM
======================================*/

function editItem(id){

    const item = items.find(item=>item.id===id);

    if(!item) return;

    itemName.value = item.name;

    itemType.value = item.type;

    itemLocation.value = item.location;

    contact.value = item.contact;

    itemDescription.value = item.description;

    editItemId = id;

    saveItem.innerHTML = "Update Item";

}

/*=====================================
        MARK RETURNED
======================================*/

function markReturned(id){

    items = items.map(item=>{

        if(item.id===id){

            item.status = "Returned";

        }

        return item;

    });

    localStorage.setItem("items",JSON.stringify(items));

    displayItems();

    showToast("✅ Item Returned");

}

/*=====================================
        CONTACT OWNER
======================================*/

function contactOwner(number){

    window.location.href = `tel:${number}`;

}

/*=====================================
        SEARCH
======================================*/

const searchItem = document.getElementById("searchItem");

searchItem.addEventListener("keyup",()=>{

    const keyword = searchItem.value.toLowerCase();

    const cards = document.querySelectorAll(".lost-card");

    cards.forEach(card=>{

        const text = card.innerText.toLowerCase();

        card.style.display =

        text.includes(keyword)

        ? "block"

        : "none";

    });

});

/*=====================================
        CLEAR FORM
======================================*/

function clearForm(){

    itemName.value="";

    itemLocation.value="";

    contact.value="";

    itemDescription.value="";

    itemType.selectedIndex=0;

}

/*=====================================
        TOAST
======================================*/

function showToast(message){

    const toast=document.createElement("div");

    toast.className="toast";

    toast.innerHTML=message;

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.classList.add("show");

    },100);

    setTimeout(()=>{

        toast.remove();

    },3000);

}