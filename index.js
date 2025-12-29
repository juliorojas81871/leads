let myLeads = []
// Cache DOM elements
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const deleteBtn = document.getElementById("delete-btn")
const tabBtn = document.getElementById("tab-btn")
// Constants
const STORAGE_KEY = "myLeads"
// Initialize leads from localStorage
function initializeLeads() {
    const leadsFromLocalStorage = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (leadsFromLocalStorage) {
        myLeads = leadsFromLocalStorage
        render(myLeads)
    }
}
// Validate URL
function isValidUrl(string) {
    try {
        const url = new URL(string)
        return url.protocol === "http:" || url.protocol === "https:"
    } catch (_) {
        return false
    }
}
// Save leads to localStorage
function saveLeads() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(myLeads))
}
// Delete individual lead
function deleteLead(index) {
    if (confirm("Are you sure you want to delete this lead?")) {
        myLeads.splice(index, 1)
        saveLeads()
        render(myLeads)
    }
}
// Render leads to the DOM
function render(leads) {
    const listItems = leads.map((lead, index) => `
        <li>
            <a target='_blank' href='${lead}'>
                ${lead}
            </a>
            <button class='delete-lead-btn' data-index='${index}'>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    <line x1="10" y1="11" x2="10" y2="17"></line>
                    <line x1="14" y1="11" x2="14" y2="17"></line>
                </svg>
            </button>
        </li>
    `).join('')
    
    ulEl.innerHTML = listItems
    // Add event listeners to delete buttons
    const deleteLeadBtns = document.querySelectorAll('.delete-lead-btn')
    deleteLeadBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'))
            deleteLead(index)
        })
    })
}
// Add lead to the list
function addLead(url) {
    if (!url || !isValidUrl(url)) {
        alert("Please enter a valid URL (starting with http:// or https://)")
        return false
    }
    
    myLeads.push(url)
    saveLeads()
    render(myLeads)
    return true
}
// Event Listeners
tabBtn.addEventListener("click", function() {    
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        addLead(tabs[0].url)
    })
})
inputBtn.addEventListener("click", function() {
    const inputValue = inputEl.value.trim()
    
    if (addLead(inputValue)) {
        inputEl.value = ""
    }
})
deleteBtn.addEventListener("dblclick", function() {
    if (confirm("Are you sure you want to delete all leads?")) {
        localStorage.clear()
        myLeads = []
        render(myLeads)
    }
})
// Allow Enter key to submit
inputEl.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        inputBtn.click()
    }
})
// Initialize on load
initializeLeads()