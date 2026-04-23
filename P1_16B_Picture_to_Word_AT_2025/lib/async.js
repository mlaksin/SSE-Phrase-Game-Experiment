export async function Once(element, eventName, options = { once: true }) {
	await new Promise((resolve, reject) => {
		try {
			element.addEventListener(eventName, resolve, options);
		} catch (e) {
			reject(e);
		}
	});
}