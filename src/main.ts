import './style.css'

const nav = document.querySelector<HTMLElement>('[data-nav]')
const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]')
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'))
const sections = navLinks
  .map((link) => {
    const id = link.getAttribute('href')?.slice(1)
    return id ? document.getElementById(id) : null
  })
  .filter((section): section is HTMLElement => Boolean(section))

const yearEl = document.querySelector<HTMLElement>('[data-year]')
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear())
}

function setNavOpen(open: boolean): void {
  if (!nav || !toggle) return
  nav.classList.toggle('is-open', open)
  toggle.setAttribute('aria-expanded', String(open))
}

toggle?.addEventListener('click', () => {
  const isOpen = toggle.getAttribute('aria-expanded') === 'true'
  setNavOpen(!isOpen)
})

navLinks.forEach((link) => {
  link.addEventListener('click', () => setNavOpen(false))
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setNavOpen(false)
})

document.addEventListener('click', (event) => {
  if (!nav || !toggle) return
  const target = event.target
  if (!(target instanceof Node)) return
  if (nav.contains(target) || toggle.contains(target)) return
  setNavOpen(false)
})

function updateActiveSection(): void {
  const offset = window.scrollY + 120
  let currentId = sections[0]?.id

  for (const section of sections) {
    if (section.offsetTop <= offset) {
      currentId = section.id
    }
  }

  navLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${currentId}`
    if (isActive) {
      link.setAttribute('aria-current', 'true')
    } else {
      link.removeAttribute('aria-current')
    }
  })
}

let ticking = false
window.addEventListener(
  'scroll',
  () => {
    if (ticking) return
    ticking = true
    window.requestAnimationFrame(() => {
      updateActiveSection()
      ticking = false
    })
  },
  { passive: true },
)

updateActiveSection()
