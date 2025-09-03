<template>
	<div class="p-6">
		<p class="max-w-sm mb-6">
			It seems that <b>preflight</b> is removed in shadowDom (set useShadow = true in sdk.js). If I dont' add `border-solid` the border doesn't show up. Also shadows don't work and other preflight options.
		</p>
		<input class="border shadow-lg shadow-rose-600 border-rose-200 rounded-lg p-3" />
	</div>
</template>