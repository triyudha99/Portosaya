// Hamburger menu toggle
document.addEventListener('DOMContentLoaded', function() {
	var hamburger = document.getElementById('hamburger-menu');
	var navbar = document.getElementById('main-navbar');
	if (hamburger && navbar) {
		hamburger.addEventListener('click', function() {
			navbar.classList.toggle('open');
		});
		// Optional: close menu when link clicked (mobile UX)
		navbar.querySelectorAll('a').forEach(function(link) {
			link.addEventListener('click', function() {
				if (window.innerWidth <= 600) {
					navbar.classList.remove('open');
				}
			});
		});
	}
});
// Gallery logic for projects.html
const galleryImages = [
	'gambarprojek/Screenshot (316).png',
	'gambarprojek/Screenshot (317).png',
	'gambarprojek/Screenshot (320).png',
	'gambarprojek/Screenshot (321).png'
];
let galleryIndex = 0;

function showGalleryImage(idx) {
	const img = document.getElementById('gallery-img');
	if (img) {
		img.src = galleryImages[idx];
	}
}

function setupGallery() {
	const prevBtn = document.getElementById('btn-prev');
	const nextBtn = document.getElementById('btn-next');
	if (prevBtn && nextBtn) {
		prevBtn.onclick = function() {
			galleryIndex = (galleryIndex - 1 + galleryImages.length) % galleryImages.length;
			showGalleryImage(galleryIndex);
		};
		nextBtn.onclick = function() {
			galleryIndex = (galleryIndex + 1) % galleryImages.length;
			showGalleryImage(galleryIndex);
		};
	}
}

// Neon text per-letter animation
function animateNeonText() {
	const text = `Hi-,-What's- your-name?-Nice-to-meet-you-ya”`;
	const container = document.getElementById('neon-animated-text');
	if (!container) return;
	container.innerHTML = '';
	let i = 0;
	function showNextChar() {
		if (i < text.length) {
			if (text[i] === '\n') {
				container.appendChild(document.createElement('br'));
			} else {
				const span = document.createElement('span');
				span.textContent = text[i];
				span.className = 'neon-letter';
				container.appendChild(span);
			}
			i++;
			setTimeout(showNextChar, 28);
		}
	}
	showNextChar();
}


// SPA navigation
function showHomeElements(show) {
	const gundam = document.getElementById('gundam-container');
	const neonBox = document.querySelector('.neon-box');
	const neonText = document.getElementById('neon-animated-text');
	if (gundam) gundam.style.display = show ? '' : 'none';
	if (neonBox) neonBox.style.display = show ? '' : 'none';
	if (neonText) neonText.style.display = show ? '' : 'none';
}

function loadPage(page) {
	const mainContent = document.getElementById('main-content');
	// Remove all children (including event listeners)
	while (mainContent.firstChild) {
		mainContent.removeChild(mainContent.firstChild);
	}
	mainContent.style.display = 'none';
	if (!page || page === 'home.html') {
		showHomeElements(true);
		animateNeonText();
		mainContent.style.display = '';
		// Kosongkan mainContent jika home, atau bisa diisi konten home jika ada
	} else {
		showHomeElements(false);
		fetch(page)
			.then(res => res.text())
			.then(html => {
				const temp = document.createElement('div');
				temp.innerHTML = html;
				temp.querySelectorAll('script,style').forEach(el => el.remove());
				mainContent.innerHTML = temp.innerHTML;
				mainContent.style.display = '';
				if (page === 'projects.html') setupGallery();
			});
	}
}

function setupNavbar() {
	document.querySelectorAll('.navbar-skew a[data-page]').forEach(link => {
		link.addEventListener('click', function(e) {
			e.preventDefault();
			const page = this.getAttribute('data-page');
			loadPage(page);
		});
	});
}

document.addEventListener('DOMContentLoaded', function() {
		animateNeonText();
		setupNavbar();
		loadPage('home.html');
		// Setup gallery if on projects.html
		if (window.location.pathname.endsWith('projects.html')) {
			setupGallery();
		}
});
