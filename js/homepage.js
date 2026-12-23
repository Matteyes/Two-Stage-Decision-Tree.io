// Shared behavior for the two profile pages, after Vue has mounted.
(() => {
  const menu = document.querySelector('header button')
  const links = [...document.querySelectorAll('nav a')]
  const sections = links.map(link => document.querySelector(link.hash))
  function setMenu(open) {
    menu.setAttribute('aria-expanded', open)
    document.querySelector('nav').classList.toggle('open', open)
    menu.textContent = open ? '×' : '☰'
  }
  menu.onclick = () => {
    const open = menu.getAttribute('aria-expanded') !== 'true'
    setMenu(open)
    if (open) links[0].focus()
  }
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setMenu(false)
  })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false)
      menu.focus()
    }
  })
  function highlight() {
    const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
    let active = 0
    sections.forEach((section, i) => {
      if (bottom || section.getBoundingClientRect().top <= 110) active = i
    })
    links.forEach((link, i) => {
      if (i === active) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    })
  }
  window.addEventListener('scroll', highlight, { passive: true })
  window.addEventListener('resize', highlight)
  highlight()

  const search = document.querySelector('.filters input')
  const year = document.querySelector('.filters select')
  const records = [...document.querySelectorAll('.citations li')].map(row => {
    const text = row.textContent.toLowerCase().replace(/\s+/g, ' ')
    const match = text.match(/[(（]((?:19|20)\d{2})[)）]/)
    return { row, text, year: match && match[1] }
  })
  const years = new Set(records.map(record => record.year).filter(Boolean))
  for (const value of [...years].sort().reverse()) year.add(new Option(value, value))
  function filter() {
    const words = search.value.toLowerCase().trim().split(/\s+/)
    let count = 0
    for (const record of records) {
      record.row.hidden = (year.value && year.value !== record.year) ||
        !words.every(word => record.text.includes(word))
      if (!record.row.hidden) count++
    }
    document.querySelector('[role=status]').hidden = count > 0
    highlight()
  }
  search.oninput = year.onchange = filter
  filter()

  // Illustrative scatter plot with a repeatable point distribution.
  const plot = document.querySelector('.plot')
  let seed = 42
  function random() {
    seed = seed * 16807 % 2147483647
    return seed / 2147483647
  }
  let line = ''
  let dots = ''
  for (let x = 0; x <= 900; x += 3) {
    const y = 390 - 300 / (1 + Math.exp((420 - x) / 94)) + 26 * Math.sin(x / 85)
    line += (x ? 'L' : 'M') + x + ' ' + y
    const offset = (random() + random() + random() - 1.5) * 91
    dots += `<circle cx="${x}" cy="${y + offset}" r="${1 + random() * 3}" opacity="${0.15 + random() * 0.55}"/>`
  }
  plot.innerHTML = `<path d="${line}" stroke="currentColor" stroke-width="56" opacity=".09" fill="none"/>
    <path d="${line}" stroke="currentColor" stroke-width="2" fill="none"/>${dots}`
})()
