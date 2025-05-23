const featureItemTemplate = document.createElement("template")
featureItemTemplate.innerHTML = `
<div class="flex gap-x-4 rounded-xl bg-white/5 p-6 ring-1 ring-inset ring-white/10">
	<div class="slot-placeholder"></div>
	<div class="text-base leading-7">
		<h3 class="font-semibold text-white"></h3>
		<p class="mt-2 text-gray-300"></p>
	</div>
</div>`

const footerLinkTemplate = document.createElement("template")
footerLinkTemplate.innerHTML = `
<div class='flex items-center py-3'>
	<a class='text-sm leading-6 text-gray-600 hover:text-gray-900'></a>
</div>`

class FeatureItem extends HTMLElement {
	constructor() {
		super()

		const slotContent = Array.from(this.childNodes)
		this.innerHTML = ''
		this.append(featureItemTemplate.content.cloneNode(true))

		const placeholder = this.querySelector('.slot-placeholder')
		slotContent.forEach(node => placeholder.appendChild(node))

		this.querySelector("h3").innerText = this.getAttribute("title")
		this.querySelector("p").innerText = this.getAttribute("description")
	}
}

class FooterLink extends HTMLElement {
	constructor() {
		super()
		this.append(footerLinkTemplate.content.cloneNode(true))
		const anchor = this.querySelector("a")
		anchor.innerText = this.getAttribute("text")
		anchor.setAttribute("href", this.getAttribute("href"))
	}
}

customElements.define("feature-item", FeatureItem)
customElements.define("footer-link", FooterLink)


function onDomContentLoaded() {
	const footerDate = document.getElementById("footerDate")
	footerDate.innerHTML = `&copy; ${new Date().getFullYear()} Bizmate, All rights reserved.`
}

document.addEventListener("DOMContentLoaded", onDomContentLoaded)
