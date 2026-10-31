<template>
	<!-- Apex: one of the company's HR pages (a website page of apex_customization)
	inside the app, without the website's header and footer. -->
	<ion-page>
		<ion-content class="ion-no-padding">
			<div class="flex flex-col h-screen w-screen">
				<div class="w-full sm:w-96 flex flex-col h-full">
					<header
						class="flex flex-row bg-white shadow-sm py-4 px-3 items-center border-b sticky top-0 z-10"
					>
						<Button variant="ghost" class="!pl-0 hover:bg-white" @click="back">
							<FeatherIcon name="chevron-left" class="h-5 w-5" />
						</Button>
						<h2 class="text-xl font-semibold text-gray-900">{{ title }}</h2>
					</header>
					<iframe
						v-if="page"
						ref="frame"
						:src="page"
						class="w-full grow border-0"
						@load="onLoad"
					/>
				</div>
			</div>
		</ion-content>
	</ion-page>
</template>

<script setup>
import { IonContent, IonPage } from "@ionic/vue"
import { FeatherIcon } from "frappe-ui"
import { computed, ref } from "vue"
import { useRoute, useRouter } from "vue-router"

const route = useRoute()
const router = useRouter()
const frame = ref(null)

// Only a page of this site ("/my-day", not "//other.site" or "https://...").
const page = computed(() => {
	const p = String(route.query.page || "")
	return p.startsWith("/") && !p.startsWith("//") ? p : ""
})
const title = ref(String(route.query.title || ""))

function back() {
	window.history.length > 1 ? router.back() : router.replace({ name: "Home" })
}

function onLoad() {
	const doc = frame.value?.contentDocument
	if (!doc) return
	const style = doc.createElement("style")
	style.textContent =
		".navbar,.web-footer,footer,.page-breadcrumbs,.page-header-wrapper{display:none!important}" +
		"body{padding-top:0!important;background:#fff}.page-content-wrapper,.container{padding-top:0!important}"
	doc.head.appendChild(style)
	if (!title.value) title.value = doc.title
	// Desk links (a form, a report) leave the app instead of opening inside the frame.
	doc.querySelectorAll('a[href^="/desk"], a[href^="/app"]').forEach((a) => (a.target = "_top"))
}
</script>
