(function () {
  const COL_TITLE = 0;
  const COL_REGION = 1;
  const COL_VERSION = 2;
  const COL_LANGUAGES = 3;
  const COL_RATING = 4;

  function getSortValue(td, colIndex) {
    switch (colIndex) {
      case COL_TITLE: {
        const a = td.querySelector('a');
        return a ? a.textContent.trim().toLowerCase() : '';
      }
      case COL_REGION: {
        const img = td.querySelector('img.flag');
        return img ? img.title.toLowerCase() : '';
      }
      case COL_VERSION: {
        return td.textContent.trim();
      }
      case COL_LANGUAGES: {
        return td.textContent.trim().toLowerCase();
      }
      case COL_RATING: {
        const text = td.textContent.trim();
        const val = parseFloat(text);
        return isNaN(val) ? -1 : val;
      }
      default:
        return td.textContent.trim().toLowerCase();
    }
  }

  function compareVersions(a, b) {
    const partsA = a.split('.').map(Number);
    const partsB = b.split('.').map(Number);
    const len = Math.max(partsA.length, partsB.length);
    for (let i = 0; i < len; i++) {
      const na = partsA[i] ?? 0;
      const nb = partsB[i] ?? 0;
      if (na !== nb) return na - nb;
    }
    return 0;
  }

  function compareValues(a, b, colIndex) {
    if (colIndex === COL_VERSION) {
      return compareVersions(a, b);
    }
    if (colIndex === COL_RATING) {
      return a - b;
    }
    return a.localeCompare(b);
  }

  function sortTable(table, colIndex, direction) {
    const tbody = table.querySelector(':scope > tbody');
    if (!tbody) return;

    const rows = Array.from(tbody.querySelectorAll(':scope > tr'));
    const tds = rows.map(row => {
      const cells = row.querySelectorAll(':scope > td');
      return { row, value: getSortValue(cells[colIndex], colIndex) };
    });

    tds.sort((a, b) => {
      const cmp = compareValues(a.value, b.value, colIndex);
      return direction === 'asc' ? cmp : -cmp;
    });

    tds.forEach(({ row }) => tbody.appendChild(row));
  }

  function updateHeaderIndicators(headers, activeIndex, direction) {
    headers.forEach((th, i) => {
      th.classList.remove('sort-asc', 'sort-desc');
      if (i === activeIndex) {
        th.classList.add(direction === 'asc' ? 'sort-asc' : 'sort-desc');
      }
    });
  }

  function wireTable(table) {
    const headerRow = table.querySelector('caption table th');
    if (!headerRow) return;

    const headers = Array.from(table.querySelectorAll('caption table th'));
    if (headers.length === 0) return;

    let sortState = { colIndex: -1, direction: 'asc' };

    headers.forEach((th, i) => {
      th.classList.add('sortable-header');
      th.addEventListener('click', () => {
        let newDirection;
        if (sortState.colIndex === i) {
          newDirection = sortState.direction === 'asc' ? 'desc' : 'asc';
        } else {
          newDirection = 'asc';
        }
        sortState = { colIndex: i, direction: newDirection };
        sortTable(table, i, newDirection);
        updateHeaderIndicators(headers, i, newDirection);
      });
    });
  }

  function init() {
    const tables = document.querySelectorAll('table.hovertable');
    tables.forEach(wireTable);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
