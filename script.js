// let interview = [{name:'card-1'}];
// let rejected = [];
// let all = [];
let interviewList = [];
let rejectedList = [];
let currentStatus = 'all'


let total = document.getElementById("total");
let interview = document.getElementById("interview");
let rejected = document.getElementById("rejected");

const allFilterBtn = document.getElementById('all-btn');
const interviewFilterBtn = document.getElementById('interview-btn');
const rejectedFilterBtn = document.getElementById('rejected-btn');


const INTERVIEW_BTN = document.getElementsByClassName('i-btn');
const REJECTED_BTN = document.getElementsByClassName('r-btn');
const TotalCount = document.getElementById('eight-count');



const allCardSection = document.getElementById('all-cards');
console.log(allCardSection.children.length,TotalCount)
const mainContainer = document.querySelector('body');
const filterSection = document.getElementById('filter-section');








// function calculateCounts() {
//     total.textContent = allCardSection.children.length;
//     interview.innerText = interviewList.length;
//     rejected.innerText = rejectedList.length;

// }
// calculateCounts();
function toggleStyle(buttonId) {
    if (buttonId == 'interview-btn') {
        TotalCount.innerText = interviewList.length
    }
    if (buttonId == 'rejected-btn') {
        TotalCount.innerText = rejectedList.length
    }
    if (buttonId == 'all-btn') {
        TotalCount.innerText = document.getElementById('all-cards').children.length
    }


    // remove active styles from all buttons
    allFilterBtn.classList.remove('bg-blue-600', 'text-white');
    interviewFilterBtn.classList.remove('bg-blue-600', 'text-white');
    rejectedFilterBtn.classList.remove('bg-blue-600', 'text-white');

    // add default styles to all buttons
    allFilterBtn.classList.add('bg-white', 'text-gray-800');
    interviewFilterBtn.classList.add('bg-white', 'text-gray-800');
    rejectedFilterBtn.classList.add('bg-white', 'text-gray-800');
    // console.log(buttonId);

    // add active styles to the selected button

    const selectedButton = document.getElementById(buttonId);

    // console.log(selectedButton);

    // remove default styles from the selected button and add active styles

    selectedButton.classList.remove('bg-white', 'text-gray-800');
    selectedButton.classList.add('bg-blue-600', 'text-white');

    if (buttonId == 'interview-btn') {
        allCardSection.classList.add('hidden')
        filterSection.classList.remove('hidden')
    } else if (buttonId == 'all-btn') {
        allCardSection.classList.remove('hidden')
        filterSection.classList.add('hidden')
    }



}
// start of filter functionality
mainContainer.addEventListener('click', function (event) {
    console.log(event.target.classList.contains('i-btn'));
    // console.log(event.target.parentNode.parentNode);

    if (event.target.classList.contains('i-btn')) {
        const parentNode = event.target.parentNode.parentNode;
        const companyName = parentNode.querySelector('.companyName').innerText
        const jobName = parentNode.querySelector('.jobName').innerText
        const jobDescription = parentNode.querySelector('.jobDescription').innerText
        const statusBtn = parentNode.querySelector('.statusBtn').innerText
        const notes = parentNode.querySelector('.notes').innerText
        //   console.log(companyName,jobName,jobDescription,statusBtn,notes);
        parentNode.querySelector('.statusBtn').innerText = 'INTERVIEW'
        const cardInfo = {
            companyName,
            jobName,
            jobDescription,
            statusBtn: 'INTERVIEW',
            notes
        }
        // console.log(cardInfo)
        const jobExist = interviewList.find(item => item.companyName == cardInfo.companyName)
        parentNode.querySelector('.statusBtn').innerText = 'INTERVIEW'

        if (!jobExist) {
            interviewList.push(cardInfo)

        }

        //  calculateCounts();


        renderInterview()
        // console.log(interviewList)

    }






});

function renderInterview() {
    filterSection.innerHTML = '';
    for (let interview of interviewList) {
        console.log(interview)
        let div = document.createElement('div')
        div.className = '  card bg-white p-4 rounded-lg flex justify-between'
        div.innerHTML = `
             <div>
                
                <h1 class="companyName text-blue-950 font-bold text-2xl">${interview.companyName}</h1>
                <p class=" jobName text-gray-500">${interview.jobName}</p>
                <br>
                <p class=" jobDescription text-gray-500">${interview.jobDescription}</p>
 <br>
  <p class="statusBtn font-medium text-[14px] text-[#002C5C] rounded-1 bg-[#EEF4FF] py-[8px] px-[12px] rounded-[4px] w-fit uppercase">${interview.statusBtn}</p>
 <br>
 <br>
 <p class=" notes text-gray-600">Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.</p>
 <br>
 <div class="flex gap-2">
    <button class=" i-btn border border-green-500 rounded-lg py-2 px-0  text-green-500 w-30 hover:bg-green-100 ">INTERVIEW</button>
    <button class=" r-btn border border-red-600 rounded-lg py-2 px-0  text-red-600 w-30 hover:bg-red-100">REJECTED</button>
 </div>


            </div>
            <!-- main part 2 -->
            <div>
                <img src="./Trash.png" alt="">

            </div>
         </div>
       
       `
        filterSection.appendChild(div)
    }

}






