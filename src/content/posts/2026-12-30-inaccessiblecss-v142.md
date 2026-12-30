---
title: inaccessible.css v1.4.2
description: ''
publishedDate: 2026-12-30T15:17:43.849Z
syndicate: true
---

Only six years since I last published an update, but I've revisited my [inaccessible.css](https://inaccessible-css.netlify.app/) project and published [v1.4.2](https://www.npmjs.com/package/inaccessible.css): it now adds a highlight to any `<video>` elements that don't have a child `<track>`. The `:has` selector makes these little checks so much easier!
The idea behind this project is that one includes the stylesheet within your project during development: the ugly outlines will highlight any potential accessibility issues and nudge you and your team to sort it out. If someone forgets to omit the stylesheet from your production builds I accept no responsibility.
