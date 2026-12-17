---
title: Gallery
layout: layout.njk
heroImage: "/images/hero-gallery.jpg"
---
<em>Breaded cod on a bed of lettuce and cucumber, served on freshly baked sourdough, with home-made tartar sauce (mayonnaise with chopped gherkins, capers, parsley and tarragon with a splash of lemon juice). <br>
AKA: a fish finger sarnie.</em><br>
<br>
# Gallery

As you can see, and as my friends are always delighted to point out, I'm no photographer. My photos are lousy.

The thing is, I prefer to just *do*, so taking beauty shots of ingredients and food rarely occurs to me until after I've taken a massive bite and ruined it, or everything is done and cleared away.

Therefore, I present to you: real, unposed shots of my blundering about in the kitchen, - if only to set the bar really, *really* low. 

This site is about making it easy for you to make a thing to eat - not to show off my baking skills. You can probably do better - so take solace in the fact that your stuff doesn't *have* to look like it came out of a professional bakery to smell good, taste good, and cause people to make happy noises when they chew.  

Below, you'll find results - warts 'n all:
<ul>
<li>Some loaves collapsed due to overproved dough.</li>
<li>Some burned slightly.</li>
<li>Some are wonky.</li>
<li>Some are scored, some are not.</li>
<li>Some came from starters with different ratios</li>
<li>Some are made with butter, some with olive oil, some with neither.</li>
<li>Yes, I know my chopping board is burnt.</li>
</ul>
 


{% if gallery.length %}
<section class="gallery-group">
<h2>Latest photos</h2>
<div class="gallery">
{% for item in gallery %}
<figure>
<button type="button" class="gallery-open" data-caption="{{ item.caption }}" aria-label="View larger: {{ item.alt }}"><img src="/images/gallery/{{ item.file }}" alt="{{ item.alt }}" title="{{ item.alt }}" loading="lazy" sizes="(min-width: 600px) 300px, 100vw" eleventy:widths="400,800,1600"></button>
{% if item.caption %}<figcaption>{{ item.caption }}</figcaption>{% endif %}
</figure>
{% endfor %}
</div>
</section>
{% endif %}

{% for group in collections.imageGroups %}
<section class="gallery-group">
<h2>{{ group.name | capitalize }}</h2>
<div class="gallery">
{% for image in group.images %}
<figure>
<button type="button" class="gallery-open" data-caption="{{ image.caption }}" aria-label="View larger: {{ image.alt }}"><img src="{{ image.url }}" alt="{{ image.alt }}" title="{{ image.alt }}" loading="lazy" sizes="(min-width: 600px) 300px, 100vw" eleventy:widths="400,800,1600"></button>
<figcaption>{{ image.caption }}</figcaption>
</figure>
{% endfor %}
</div>
</section>
{% endfor %}

<p style="text-align:center; margin-top:1rem;">
  <a href="#top">↑ Back to top</a>
</p>

<dialog id="lightbox" class="lightbox" aria-label="Photo viewer">
<button type="button" class="lb-close" aria-label="Close">&times;</button>
<button type="button" class="lb-prev" aria-label="Previous photo">&#8249;</button>
<button type="button" class="lb-next" aria-label="Next photo">&#8250;</button>
<div class="lb-stage"></div>
<p class="lb-caption"></p>
</dialog>
<script src="/lightbox.js" defer></script>
