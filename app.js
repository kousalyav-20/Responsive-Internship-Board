/* Browser code for the internship board. filter.js is loaded first and gives us window.Board.
   Open the page through a local server, not by double-clicking the file (fetch() does not work on file://):
     npx serve .        or        python -m http.server 8080        or VS Code "Live Server". */
'use strict';

const els = {
  form: document.querySelector('.filters'),
  q: document.getElementById('q'),
  domain: document.getElementById('domain'),
  count: document.getElementById('count'),
  state: document.getElementById('state'),
  list: document.getElementById('list'),
};

let all = [];

async function loadInternships() {
  showState('loading');
  try {
    const response = await fetch('data/internships.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const body = await response.json();
    all = body.internships;
    fillDomainOptions(all);
    update();
  } catch (error) {
    console.error('Could not load internships:', error.message);
    showState('error');
  }
}

function fillDomainOptions(list) {
  for (const domain of Board.uniqueValues(list, 'domain')) {
    els.domain.add(new Option(domain, domain));
  }
}

function currentFilters() {
  // TODO: also read the checked mode radio: els.form.elements.mode.value
  return { query: els.q.value, domain: els.domain.value, mode: 'all' };
}

function update() {
  const shown = Board.filterInternships(all, currentFilters());
  els.count.textContent = Board.countLabel(shown.length);
  if (shown.length === 0) showState('empty');
  else { showState(null); render(shown); }
}

/** state: 'loading' | 'empty' | 'error' | null (hide the message). */
function showState(state) {
  els.state.hidden = state === null;
  if (state) els.list.replaceChildren();
  // TODO: set els.state content for each state.
  //   loading: "Loading internships..." (consider aria-busy="true" on the list)
  //   empty:   "No internships match. " plus a Clear filters button that resets the form and calls update()
  //   error:   "We could not load internships. " plus a Retry button that calls loadInternships()
  // Build elements with document.createElement and textContent, not innerHTML with data in it.
}

function render(list) {
  // TODO: clone #card-template for each internship, fill it with textContent, and append to els.list.
  // TODO: "View details" opens the dialog for that internship; remember the button so focus can go back to it.
  els.list.replaceChildren();
}

// TODO: listen for 'input' on the search box and 'change' on the form, and call update().
// Optional: wait 150 ms after typing stops before filtering (debounce).

loadInternships();
