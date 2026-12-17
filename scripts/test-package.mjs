import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { checkNpmPackage } from "../../../packages/widget-build/shared-resources/widget-preset/testNpmPackage.mjs";
import { Widget } from "../dist/npm/index.js";
import { WidgetComponent as Preview } from "../dist/npm/ssr.js";

const id = checkNpmPackage({ css: false });
assert.equal(typeof Widget, "function");

const props = {level:"beginner",game:{cardsPerGame:5,revealAfterSeconds:8},example:{label:"Beginner",english:"bread",french:"pain"}};
const html = renderToStaticMarkup(createElement(Preview, props));
assert.match(html, /pain/);
assert.ok(html.includes(`reactedge-${id}`));

const challenge = renderToStaticMarkup(createElement(Preview, {
  level: "random",
  data: { title: "Daily challenge", description: "Practise French" },
  levels: [{ label: "Beginner", href: "/lessons#beginner" }],
}));
assert.match(challenge, /Daily challenge/);
assert.ok(challenge.includes('href="/lessons#beginner"'));
