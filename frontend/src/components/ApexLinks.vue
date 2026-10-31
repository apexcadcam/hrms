<template>
	<!-- Apex: the company's own HR pages (apex_customization), opened inside the app. -->
	<div v-if="links.data?.items?.length" class="flex flex-col gap-5 my-4 w-full">
		<div class="text-lg font-medium text-gray-900">{{ links.data.title }}</div>
		<div class="flex flex-col bg-white rounded">
			<router-link
				v-for="(link, i) in links.data.items"
				:key="link.page"
				class="flex flex-row flex-start p-4 items-center justify-between"
				:class="i < links.data.items.length - 1 && 'border-b'"
				:to="{ name: 'ApexPage', query: { page: link.page, title: link.title } }"
			>
				<div class="flex flex-row items-center gap-3 grow">
					<FeatherIcon :name="link.icon || 'file-text'" class="h-5 w-5 text-gray-500" />
					<div class="text-base font-normal text-gray-800">{{ link.title }}</div>
				</div>
				<FeatherIcon name="chevron-right" class="h-5 w-5 text-gray-500" />
			</router-link>
		</div>
	</div>
</template>

<script setup>
import { createResource, FeatherIcon } from "frappe-ui"

const links = createResource({
	url: "apex_customization.apex_hr_automation.hr_app.links",
	auto: true,
	cache: "apex_hr_links",
})
</script>
