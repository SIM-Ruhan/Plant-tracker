let thrivingList = [];
let strugglingList = [];
let currentStatus ='all';

let total = document.getElementById('total');
let thrive = document.getElementById('thriveCount');
let strugle = document.getElementById('struglingCount');

const allFilterBtn = document.getElementById('all-filter-btn');
const thrivingFilterBtn = document.getElementById('thriving-filter-btn');
const strugglingFilterBtn = document.getElementById('struggling-filter-btn');
const filteredSection = document.getElementById('filtered-section');

const allCardSection = document.getElementById('allCard');
const mainContainer = document.getElementById('main');


function calculateCount(){
    total.innerText = allCardSection.children.length;
    thriveCount.innerText = thrivingList.length;
    struglingCount.innerText = strugglingList.length;
}
calculateCount();

function toggleStyle(id){
allFilterBtn.classList.remove('bg-black','text-white');
thrivingFilterBtn.classList.remove('bg-black','text-white');
strugglingFilterBtn.classList.remove('bg-black','text-white');

allFilterBtn.classList.add('bg-gray-300','text-black');
thrivingFilterBtn.classList.add('bg-gray-300','text-black');
strugglingFilterBtn.classList.add('bg-gray-300','text-black');

const selected = document.getElementById(id);
currentStatus = id;
selected.classList.remove('bg-gray-300','text-black');
selected.classList.add('bg-black','text-white');


if(id == 'thriving-filter-btn'){
    allCardSection.classList.add('hidden');
    filteredSection.classList.remove('hidden');
renderThriving();
}
else if(id == 'all-filter-btn'){
    filteredSection.classList.add('hidden');
    allCardSection.classList.remove('hidden');

}
else if(id == 'struggling-filter-btn'){
    allCardSection.classList.add('hidden');
    filteredSection.classList.remove('hidden');
renderStruggling();
}

}

mainContainer.addEventListener('click',function(event){
    console.log(event.target.classList.contains('thriving-btn'));
if(event.target.classList.contains('thriving-btn')){
    const parentNode = event.target.parentNode.parentNode;
const plantName = parentNode.querySelector('.plantName').innerText;
const light = parentNode.querySelector('.light').innerText;
const water = parentNode.querySelector('.water').innerText;
const status = parentNode.querySelector('.status');
const notes = parentNode.querySelector('.notes').innerText;
parentNode.querySelector('.status').innerText = 'Thrive';
let cardinfo = {
    plantName,
    light,
    water,
    status: "Thrive",
    notes
};

const plantExist = thrivingList.find(item=> item.plantName == cardinfo.plantName);



if(!plantExist){
    thrivingList.push(cardinfo);
}

strugglingList = strugglingList.filter(item=>item.plantName != cardinfo.plantName);


calculateCount();
if(currentStatus == 'struggling-filter-btn'){
    renderStruggling();
}

}
else if(event.target.classList.contains('struggling-btn')){
    const parentNode = event.target.parentNode.parentNode;
const plantName = parentNode.querySelector('.plantName').innerText;
const light = parentNode.querySelector('.light').innerText;
const water = parentNode.querySelector('.water').innerText;
const status = parentNode.querySelector('.status');
const notes = parentNode.querySelector('.notes').innerText;
parentNode.querySelector('.status').innerText = 'Struggle';
let cardinfo = {
    plantName,
    light,
    water,
    status: "Struggling",
    notes
};

const plantExist = strugglingList.find(item=> item.plantName == cardinfo.plantName);

if(!plantExist){
   strugglingList.push(cardinfo);
}

thrivingList = thrivingList.filter(item=>item.plantName != cardinfo.plantName);
if(currentStatus == 'thriving-filter-btn'){
    renderThriving();
}
calculateCount();
// renderStruggling();
}

});

function renderThriving(){
    filteredSection.innerHTML = "";

for(let thrives of thrivingList){
    console.log(thrives);
    let div = document.createElement('div');
    div.className = 'card flex justify-between p-4 mt-4 border';
    div.innerHTML = `
    <div class="card">
    <!-- Main Part -->
     <div class="">
        <div class="">
            <p class="plantName text-4xl font-medium">${thrives.plantName}</p>
            <p class="latinName">Latin Name</p>
        </div>

     </div>
     <!-- Main Part 02 -->
      <div class="flex gap-2">
        <p class="light bg-gray-200 px-4 py-2 rounded-sm">Bright Indicate</p>
        <p class="water  bg-gray-200 px-4 py-2 rounded-sm">Weekly</p>
      </div>
      <!-- part 03 -->
       <p class="status">${thrives.status}</p>
       <p class="notes">New leaf unfurling by the east window</p>

       <div>
        <button class="thriving-btn bg-green-200 px-4 py-2 rounded-sm">Thrive</button>
        <button class="struggling-btn bg-red-200 px-4 py-2 rounded-sm">Struggle</button>
       </div>
       
 </div>
    `
filteredSection.appendChild(div);
}

}
function renderStruggling(){
    filteredSection.innerHTML = "";

for(let struggles of strugglingList){
    console.log(struggles);
    let div = document.createElement('div');
    div.className = 'card flex justify-between p-4 mt-4 border';
    div.innerHTML = `
    <div class="card">
    <!-- Main Part -->
     <div class="">
        <div class="">
            <p class="plantName text-4xl font-medium">${struggles.plantName}</p>
            <p class="latinName">Latin Name</p>
        </div>

     </div>
     <!-- Main Part 02 -->
      <div class="flex gap-2">
        <p class="light bg-gray-200 px-4 py-2 rounded-sm">Bright Indicate</p>
        <p class="water  bg-gray-200 px-4 py-2 rounded-sm">Weekly</p>
      </div>
      <!-- part 03 -->
       <p class="status">${struggles.status}</p>
       <p class="notes">New leaf unfurling by the east window</p>

       <div>
        <button class="thriving-btn bg-green-200 px-4 py-2 rounded-sm">Thrive</button>
        <button class="struggling-btn bg-red-200 px-4 py-2 rounded-sm">Struggle</button>
       </div>
       
 </div>
    `
filteredSection.appendChild(div);
}

}