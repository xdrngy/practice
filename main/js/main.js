$(function () {
  const navItems = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ];

  const cards = [
    {
      title: "Design",
      text: "Thoughtful visuals and elegant structure that support your message.",
    },
    {
      title: "Development",
      text: "Reliable, responsive pages built to look great on any device.",
    },
    {
      title: "Strategy",
      text: "Clear direction and polished content that help your brand stand out.",
    },
  ];

  $("#header").append(
    $("<div>", { class: "container navbar" }).append(
      $("<a>", { href: "#", class: "brand", text: "YourBrand" }),
      $("<nav>").append(
        $("<ul>", { class: "nav-links" }).append(
          navItems.map(function (item) {
            return $("<li>").append(
              $("<a>", { href: item.href, text: item.label }),
            );
          }),
        ),
      ),
    ),
  );

  $("#main").append(
    $("<section>", { class: "hero" }).append(
      $("<div>", { class: "container hero-grid" }).append(
        $("<div>").append(
          $("<h1>", { text: "Clean design. Strong presence." }),
          $("<p>", {
            text: "Build a polished online experience with thoughtful layout, clear messaging, and a professional visual identity.",
          }),
          $("<a>", {
            href: "#services",
            class: "btn btn-primary",
            text: "Explore Services",
          }),
          $("<a>", {
            href: "#contact",
            class: "btn btn-secondary",
            text: "Get in Touch",
          }),
        ),
        $("<div>", { class: "hero-card" }).append(
          $("<h3>", { text: "Why this works" }),
          $("<p>", {
            text: "The warm cream base, coral accents, deep navy, soft sage, and muted gold create a balanced and modern feel that feels both welcoming and refined.",
          }),
        ),
      ),
    ),
    $("<section>", { id: "services", class: "section" }).append(
      $("<div>", { class: "container" }).append(
        $("<h2>", { class: "section-title", text: "What we offer" }),
        $("<div>", { class: "cards" }).append(
          cards.map(function (card) {
            return $("<article>", { class: "card" }).append(
              $("<h4>", { text: card.title }),
              $("<p>", { text: card.text }),
            );
          }),
        ),
      ),
    ),
  );

  $("#footer").append(
    $("<div>", { class: "container" }).append(
      $("<p>", { text: "© 2026 YourBrand. All rights reserved." }),
    ),
  );
});
