import * as Audio from "./lib/audio.js";

let audioPlaying = false;
let currentMain = null;
let total_score = 0;
let feedbackToggle = true;
const LONG_WORD_FONT_SIZE = 4;
const MEDIUM_WORD_FONT_SIZE = 6;
const SHORT_WORD_FONT_SIZE = 8;
HTMLElement.prototype.addEventListenerOnce = function (event, handler) {
	this.addEventListener(event, handler, {
		once: true
	});
};
document.querySelector("body > header").style.backgroundImage = "url(" + window.DATA.start.image + ")";
document.querySelector("body > footer").style.backgroundImage = "url(" + window.DATA.end.image + ")";
document.querySelector("audio#start").src = "assets/" + window.DATA.start.audio;
document.querySelector("audio#end").src = "assets/" + window.DATA.end.audio;
document.querySelector("body > div#mask").addEventListener("click", function () {
	playHeader();
	this.remove();
});
for (const scene of window.DATA.scenes) {
	const main = document.importNode(document.querySelector("body > template").content, true);
    //
    main.querySelector("header > main > img").src = "assets/" + scene.image;
    main.querySelector("header > audio").src = "assets/" + scene.audio;
	const BUTTON_GREEN = main.querySelector("main > header > button");
	const AUDIO_GREEN = main.querySelector("main > header > audio.green");
	BUTTON_GREEN.addEventListener("click", () => {
		if (audioPlaying) {
			return;
		}
		BUTTON_GREEN.classList.add("zoom-in-fast");
		audioPlaying = true;
		Audio.PlayAudio(AUDIO_GREEN);
		currentMain.querySelector("header > main").classList.add("blink-box");
		setTimeout(() => {
			for (const s of currentMain.querySelectorAll("footer > section > main")) {
				s.classList.add("blink-box");
			};	
		}, 2500);
		setTimeout(() => {
			for (const s of currentMain.querySelectorAll("footer > section > main")) {
				s.classList?.remove("blink-box");
			};
		}, 4500);
	});
	AUDIO_GREEN.addEventListener("ended", function () {
		audioPlaying = false;
		currentMain.querySelector("header > main").classList?.remove("blink-box");
		BUTTON_GREEN.classList?.remove("zoom-in-fast");
	});
    main.querySelector("header > main").addEventListener("click", headerClick);
    //
    main.querySelector("footer > section:nth-of-type(1) > main").innerHTML = scene.text1.text;
    main.querySelector("footer > section:nth-of-type(1) > audio").src = "assets/" + scene.text1.audio;
    main.querySelector("footer > section:nth-of-type(1)").setAttribute("data-correct", scene.text1.correct ? 1 : 0);
    main.querySelector("footer > section:nth-of-type(1)").addEventListener("click", footerClick);
    main.querySelector("footer > section:nth-of-type(2) > main").innerHTML = scene.text2.text;
    main.querySelector("footer > section:nth-of-type(2) > audio").src = "assets/" + scene.text2.audio;
    main.querySelector("footer > section:nth-of-type(2)").setAttribute("data-correct", scene.text2.correct ? 1 : 0);
    main.querySelector("footer > section:nth-of-type(2)").addEventListener("click", footerClick);
    main.querySelector("footer > section:nth-of-type(3) > main").innerHTML = scene.text3.text;
    main.querySelector("footer > section:nth-of-type(3) > audio").src = "assets/" + scene.text3.audio;
    main.querySelector("footer > section:nth-of-type(3)").setAttribute("data-correct", scene.text3.correct ? 1 : 0);
    main.querySelector("footer > section:nth-of-type(3)").addEventListener("click", footerClick);
    main.querySelector("footer > section:nth-of-type(4) > main").innerHTML = scene.text4.text;
    main.querySelector("footer > section:nth-of-type(4) > audio").src = "assets/" + scene.text4.audio;
    main.querySelector("footer > section:nth-of-type(4)").setAttribute("data-correct", scene.text4.correct ? 1 : 0);
    main.querySelector("footer > section:nth-of-type(4)").addEventListener("click", footerClick);
    //
	let round_max_word_length = 0;
	for (const sec of main.querySelectorAll("footer > section")) {
		if (sec.querySelector("main").innerHTML.length > round_max_word_length) {
			round_max_word_length = sec.querySelector("main").innerHTML.length;
		}
	}
	if (round_max_word_length > 2) {
		if (round_max_word_length > 7) {
			for (const s of main.querySelectorAll("footer > section")) {
				s.querySelector("main").style.fontSize = `${LONG_WORD_FONT_SIZE}vmin`;
			}
		} else if (round_max_word_length > 4) {
			for (const s of main.querySelectorAll("footer > section")) {
				s.querySelector("main").style.fontSize = `${MEDIUM_WORD_FONT_SIZE}vmin`;
			}
		} else {
			for (const s of main.querySelectorAll("footer > section")) {
				s.querySelector("main").style.fontSize = `${SHORT_WORD_FONT_SIZE}vmin`;
			}
		}
	}
    document.body.appendChild(main);
    shuffleSections(document.querySelector("body > main:last-of-type > footer"));
}

function playHeader() {
	document.querySelector("body > header").classList.add("done");
	playMain(true);
}

function playMain(first) {
	if (audioPlaying) {
		return;
	}
	currentMain = document.querySelector("body > main.out");
	if (currentMain) {
		document.querySelector("body").classList?.remove("bg-1");
		document.querySelector("body").classList?.remove("bg-2");
		document.querySelector("body").classList?.remove("bg-3");
		document.querySelector("body").classList?.remove("bg-4");
		const minCeiled = Math.ceil(1);
		const maxFloored = Math.floor(5);
		const randomNum = Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
		document.querySelector("body").classList.add(`bg-${randomNum}`);
		currentMain.querySelector("header > div > span").innerHTML = total_score;
		currentMain.classList.remove("out");
		currentMain.classList.add("no-incorrect-attempts");
		if (first) {
			Audio.PlayAudio(document.querySelector("audio#start"));
			audioPlaying = true;
			currentMain.querySelector("header > main").classList.add("blink-box");
			setTimeout(() => {
				for (const s of currentMain.querySelectorAll("footer > section > main")) {
					s.classList.add("blink-box");
				};	
			}, 2500);
			setTimeout(() => {
				for (const s of currentMain.querySelectorAll("footer > section > main")) {
					s.classList?.remove("blink-box");
				};
			}, 4500);
			document.querySelector("audio#start").addEventListenerOnce("ended", function () {
				audioPlaying = false;
				currentMain.querySelector("header > main").classList?.remove("blink-box");
			});
		} else {
			currentMain.querySelector("header > main").classList.add("zoom-in");
			setTimeout(() => {
				for (const s of currentMain.querySelectorAll("footer > section")) {
					s.classList.add("wiggle");
				}	
				currentMain.querySelector("header > main").classList?.remove("zoom-in");
			}, 750);
		}
	} else {
		document.querySelector("body > footer").classList.remove("out");
		document.querySelector("body > footer > div > span").innerHTML = total_score;
		document.querySelector("body > footer > div > img.coin").classList.add("spiral-in");
		document.querySelector("body > footer > img.shadow").classList.add("materialize");
		Audio.PlayAudio(document.querySelector("audio#yay"));
		document.querySelector("audio#yay").addEventListener("ended", function () {
			Audio.PlayAudio(document.querySelector("audio#end"));
			document.querySelector("audio#end").addEventListener("ended", function () {
				document.querySelector("div#copyright").classList.add("on");
			});
		});
	}
}

function shuffleSections(parentNode) {
	for (let i = 0; i < 5; i++) {
		parentNode.append(parentNode.children[Math.floor(Math.random() * 3)]);
	}
}

function headerClick() {
	if (audioPlaying) {
		return;
	}
	audioPlaying = true;
	currentMain.querySelector("header > main").classList.add("zoom-in-fast");
	Audio.PlayAudio(currentMain.querySelector(":scope > header > audio"));
	currentMain.querySelector(":scope > header > audio").addEventListenerOnce("ended", function () {
		audioPlaying = false;
		currentMain.querySelector("header > main").classList?.remove("zoom-in-fast");
	});
}

function footerClick() {
	if (audioPlaying) {
		return;
	}
	audioPlaying = true;
	if (currentMain.querySelector(":scope > footer > section > main.on")) {
		currentMain.querySelector(":scope > footer > section > main.on").classList.remove("on");
	}
	this.querySelector("main").classList.add("on");
	Audio.PlayAudio(this.querySelector("audio"));
	this.querySelector("audio").addEventListenerOnce("ended", function () {
		tellCorrect();
	});
	checkAnswer();
}

function checkAnswer() {
	if (!currentMain) {
		return;
	}
	if (!currentMain.querySelector(":scope > footer > section > main.on")) {
		return;
	}
	if (currentMain.querySelector(":scope > footer > section > main.on").parentNode.getAttribute("data-correct") === "1") {
		currentMain.classList.add("correct");
		currentMain.querySelector(":scope > footer > section > main.on").classList.add("correct");
		currentMain.querySelector(":scope > footer > section > main.on").classList.add("wiggle");
		if (currentMain.classList.contains("no-incorrect-attempts")) {
			total_score++;
			document.querySelector("body > main > header > div > span").innerHTML = total_score;
		}
	} else {
		currentMain.querySelector(":scope > footer > section > main.on").classList.add("incorrect");
		currentMain.classList?.remove("no-incorrect-attempts")
	}
}

function tellCorrect() {
	if (!currentMain) {
		audioPlaying = false;
		return;
	}
	if (!currentMain.querySelector(":scope > footer > section > main.on")) {
		audioPlaying = false;
		return;
	}

	if (currentMain.querySelector(":scope > footer > section > main.on").parentNode.getAttribute("data-correct") === "1") {
		let feedbackAudio;
		if (feedbackToggle) {
			feedbackAudio = document.querySelector("audio#good-job");
			feedbackToggle = false;
		} else {
			feedbackAudio = document.querySelector("audio#thats-right");
			feedbackToggle = true;
		}
		Audio.PlayAudio(feedbackAudio);
		feedbackAudio.addEventListenerOnce("ended", function () {
			currentMain.classList.add("done");
			currentMain.addEventListener("transitionend", function () {
				audioPlaying = false;
				currentMain.remove();
				playMain();
			});
		});
	} else {
		Audio.PlayAudio(document.querySelector("audio#try-again"));
		document.querySelector("audio#try-again").addEventListenerOnce("ended", function () {
			audioPlaying = false;
			currentMain.querySelector(":scope > footer > section > main.on").classList?.remove("incorrect");
			currentMain.querySelector(":scope > footer > section > main.on").classList.remove("on");
			currentMain.querySelector(":scope > svg > line").classList.remove("on");
		});
	}
}