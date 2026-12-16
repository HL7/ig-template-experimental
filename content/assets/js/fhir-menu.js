// The menu (fhir-menu.html): turns the IG's menu.xml (a Bootstrap navbar list)
// into the just-the-docs sidebar list, with expanders for entries that have
// children, and marks the current page.
// Transform Bootstrap menu to just-the-docs format on page load
document.addEventListener('DOMContentLoaded', function() {
  const siteNav = document.getElementById('site-nav');
  if (!siteNav) return;

  const bootstrapMenu = siteNav.querySelector('ul.nav.navbar-nav');
  if (!bootstrapMenu) return;

  // Get current page URL for highlighting
  const currentPath = window.location.pathname;
  const currentPage = currentPath.split('/').pop();

  function isCurrent(href) {
    return href === currentPage || href === currentPath || currentPath.endsWith('/' + href);
  }

  // Expand/collapse button for a menu entry with children
  function makeExpander(label, listItem) {
    const expander = document.createElement('button');
    expander.className = 'nav-list-expander btn-reset';
    expander.setAttribute('aria-label', 'Toggle ' + label);
    expander.setAttribute('aria-expanded', 'false');
    const svgNs = 'http://www.w3.org/2000/svg';
    const icon = document.createElementNS(svgNs, 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS(svgNs, 'use');
    use.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', '#svg-arrow-right');
    icon.appendChild(use);
    expander.appendChild(icon);
    expander.addEventListener('click', function(e) {
      e.stopPropagation();
      const isOpen = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !isOpen);
      listItem.classList.toggle('active');
    });
    return expander;
  }

  // Copy the entries of a menu.xml list into a nav-list. An entry that holds
  // its own <ul> becomes a sub-level (any depth): its link stays a link and
  // an expander toggles its children. Returns true if the current page is
  // among the entries, so the levels above it can open.
  function buildItems(menuList, target) {
    let hasActive = false;
    Array.from(menuList.children).forEach(function(menuItem) {
      const link = menuItem.querySelector(':scope > a[href]') || menuItem.querySelector('a[href]');
      if (!link || link.getAttribute('href') === '#') return;

      const listItem = document.createElement('li');
      listItem.className = 'nav-list-item';

      const href = link.getAttribute('href');
      const navLink = document.createElement('a');
      navLink.href = href;
      navLink.className = 'nav-list-link';
      navLink.textContent = link.textContent.trim();
      const current = isCurrent(href);
      if (current) {
        navLink.classList.add('active');
        hasActive = true;
      }

      const subMenu = menuItem.querySelector(':scope > ul');
      if (subMenu) {
        const subList = document.createElement('ul');
        subList.className = 'nav-list';
        const subActive = buildItems(subMenu, subList);
        const expander = makeExpander(navLink.textContent, listItem);
        listItem.appendChild(expander);
        listItem.appendChild(navLink);
        listItem.appendChild(subList);
        if (subActive || current) {
          listItem.classList.add('active');
          expander.setAttribute('aria-expanded', 'true');
          hasActive = true;
        }
      } else {
        listItem.appendChild(navLink);
      }

      target.appendChild(listItem);
    });
    return hasActive;
  }

  // Create new nav-list structure
  const navList = document.createElement('ul');
  navList.className = 'nav-list';

  // Process each top-level menu item
  const topItems = Array.from(bootstrapMenu.children);
  for (let i = 0; i < topItems.length; i++) {
    const item = topItems[i];
    const newItem = document.createElement('li');
    newItem.className = 'nav-list-item';

    // Check if it has dropdown (children)
    const dropdown = item.querySelector('.dropdown-menu');
    if (dropdown) {
      // Item with children
      const toggle = item.querySelector('.dropdown-toggle');
      const label = toggle ? toggle.textContent.replace(/\s*\n.*/, '').trim() : '';

      // Create expander button
      const expander = makeExpander(label, newItem);

      // Create parent link
      const parentLink = document.createElement('a');
      parentLink.href = '#';
      parentLink.className = 'nav-list-link';
      parentLink.textContent = label;
      parentLink.addEventListener('click', function(e) {
        e.preventDefault();
        expander.click();
      });

      // Create children list (items may hold nested lists: deeper levels)
      const childList = document.createElement('ul');
      childList.className = 'nav-list';
      const hasActiveChild = buildItems(dropdown, childList);

      newItem.appendChild(expander);
      newItem.appendChild(parentLink);
      newItem.appendChild(childList);

      // If one of the children is active, expand the parent
      if (hasActiveChild) {
        newItem.classList.add('active');
        expander.setAttribute('aria-expanded', 'true');
      }
    } else {
      // Simple item without children
      const link = item.querySelector('a');
      if (link) {
        const newLink = document.createElement('a');
        const href = link.getAttribute('href');
        newLink.href = href;
        newLink.className = 'nav-list-link';
        newLink.textContent = link.textContent.trim();

        // Check if this is the current page
        if (href === currentPage || href === currentPath ||
            currentPath.endsWith('/' + href)) {
          newLink.classList.add('active');
        }

        newItem.appendChild(newLink);
      }
    }

    navList.appendChild(newItem);
  }

  // Replace bootstrap menu with just-the-docs menu
  bootstrapMenu.replaceWith(navList);
});
