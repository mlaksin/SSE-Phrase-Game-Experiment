import * as Async from "./async.js";

let currentAudio = null;

export async function PlayAudio(target) {
	if (currentAudio) {
		currentAudio.pause();
		currentAudio.currentTime = 0;
	}
	currentAudio = target;
	currentAudio.play();
	await Async.Once(currentAudio, "ended");
}

export async function StopAudio() {
	if (currentAudio) {
		currentAudio.pause();
	}
}