// Menu statistics (PostHog). Nothing is sent from localhost.
// The project key starts with "phc_". It is public by design and safe to keep in this file.
(function () {
    var POSTHOG_KEY = 'phc_BKL3qPb3VEHbNNGcZGrkRuTyfs4PZyUguT9ivsJyNUm7';
    var POSTHOG_HOST = 'https://eu.i.posthog.com'; // use https://us.i.posthog.com for a US account

    var enabled = !!POSTHOG_KEY && !/^(localhost|127\.0\.0\.1|)$/.test(location.hostname);

    window.track = function (event, properties) {
        if (enabled) window.posthog.capture(event, properties);
    };

    if (!enabled) return;

    // Official PostHog loader snippet.
    !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="init capture register".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

    window.posthog.init(POSTHOG_KEY, {
        api_host: POSTHOG_HOST,
        defaults: '2026-08-30',
        autocapture: false,               // only the events named in index.html
        disable_session_recording: true,
        disable_surveys: true,
        persistence: 'localStorage',      // no cookies
        person_profiles: 'identified_only' // visitors stay anonymous
    });
})();
