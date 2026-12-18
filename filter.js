/* Pure functions for the internship board: no DOM, so they are easy to test.
   In the browser they are available as window.Board; in Node tests they are require()d.
   Run the tests with:  node --test        (Node 22.13 or newer, no packages needed) */
(function (root) {
  'use strict';

  /** Lower-case and trim. null or undefined become "". */
  function normalise(text) {
    throw new Error('TODO: normalise');
  }

  /** True when the query is empty, or appears in the title, the domain or any skill (ignore case). */
  function matchesQuery(item, query) {
    throw new Error('TODO: matchesQuery');
  }

  /**
   * filters = { query, domain, mode }. "all" (or a missing value) means "any".
   * Return a NEW array; never change the list you were given.
   */
  function filterInternships(list, filters) {
    throw new Error('TODO: filterInternships');
  }

  /** Sorted list of the different values of one key, e.g. uniqueValues(list, "domain"). */
  function uniqueValues(list, key) {
    throw new Error('TODO: uniqueValues');
  }

  /** "0 internships", "1 internship", "12 internships". */
  function countLabel(n) {
    throw new Error('TODO: countLabel');
  }

  const api = { normalise, matchesQuery, filterInternships, uniqueValues, countLabel };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Board = api;
})(this);
