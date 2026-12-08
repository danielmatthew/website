---
title: Check whether a DOM element exists using jQuery
tags:
  - jquery
  - dom
  - javascript
publishedDate: 2015-06-29
---

A straightforward little post: if you want to detect whether a DOM element actually exists on the page (perhaps you're flying in the blind), you can write `if ($('selector').length) { // Foo }`. If the element is present, it'll evaluate to `true` and you can work from there.
