// ==UserScript==
// @name         Twitch Pause on Buffer
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Automatically pauses Twitch stream when buffering starts
// @match        https://www.twitch.tv/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    function hookVideo() {
        const video = document.querySelector('video');

        if (video && !video.hasPauseOnBuffer) {
            video.hasPauseOnBuffer = true;
            console.log('[PauseOnBuffer] Hooked into Twitch video');

            video.addEventListener('waiting', () => {
                console.log('[PauseOnBuffer] Buffer detected, pausing video');
                video.pause();
            });
        }
    }

    // Try to hook repeatedly until we find the video element
    setInterval(hookVideo, 1000);
})();
