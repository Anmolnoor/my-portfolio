import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

function extractSkepEntry(source, fileLabel) {
  const match = source.match(/\{[^{}]*title:\s*"skep"[^{}]*\}/s);
  assert.ok(match, `${fileLabel} is missing a skep entry`);
  return match[0];
}

test("experience timeline covers 2020-2026 milestones and is linked in TopNav", async () => {
  const experience = await readFile(
    new URL("../src/react-pages/experience.tsx", import.meta.url),
    "utf8"
  );

  for (const marker of [
    'role="list"',
    "May 2026 – Present",
    "Read the July 2026 launch story",
    "Network Administration & Security",
    "AuthWAPI",
    "Dynamic Nexus Solutions",
    "Huddle01",
    "Chain-Commerce",
    "2020 – 2021",
  ]) {
    assert.ok(
      experience.includes(marker),
      `experience.tsx is missing expected timeline marker: ${marker}`
    );
  }

  const huddleEntry = experience.match(
    /\{\s*period:\s*"([^"]+)",[^{}]*title:\s*"Huddle01"/s
  );
  assert.ok(huddleEntry, "experience.tsx is missing a standalone Huddle01 entry");
  assert.equal(huddleEntry[1], "May – Sep 2023");

  const chainCommerceEntry = experience.match(
    /\{\s*period:\s*"([^"]+)",[^{}]*title:\s*"Chain-Commerce \(Solana Riptide\)"[^{}]*\}/s
  );
  assert.ok(
    chainCommerceEntry,
    "experience.tsx is missing a standalone Chain-Commerce entry"
  );
  assert.equal(chainCommerceEntry[1], "2022");
  assert.doesNotMatch(chainCommerceEntry[0], /Huddle01/i);

  assert.ok(
    experience.indexOf('title: "Huddle01"') <
      experience.indexOf('title: "Chain-Commerce (Solana Riptide)"'),
    "Huddle01 (May – Sep 2023) must appear before Chain-Commerce (2022)"
  );

  const nav = await readFile(
    new URL("../src/components/header/TopNav.tsx", import.meta.url),
    "utf8"
  );
  assert.match(nav, /label:\s*"Experience",\s*to:\s*"\/experience"/);
});

test("skep entries are marked as private across portfolio data files", async () => {
  const projects = await readFile(
    new URL("../src/assets/projects.ts", import.meta.url),
    "utf8"
  );
  const skepProject = extractSkepEntry(projects, "projects.ts");
  assert.doesNotMatch(skepProject, /MIT,\s*on PyPI/i);
  assert.doesNotMatch(skepProject, /https:\/\/skep\.anmolnoor\.com/);
  assert.match(skepProject, /current development is private/i);
  assert.match(skepProject, /"Private"/);

  const currentlyBuilding = await readFile(
    new URL("../src/assets/currentlyBuilding.ts", import.meta.url),
    "utf8"
  );
  const skepCurrent = extractSkepEntry(
    currentlyBuilding,
    "currentlyBuilding.ts"
  );
  assert.doesNotMatch(skepCurrent, /https:\/\/skep\.anmolnoor\.com/);
  assert.match(skepCurrent, /PRIVATE PROJECT/);
  assert.match(skepCurrent, /July 2026 launch story/i);

  const aboutData = await readFile(
    new URL("../src/components/about/aboutData.ts", import.meta.url),
    "utf8"
  );
  const skepNow = extractSkepEntry(aboutData, "aboutData.ts");
  assert.match(skepNow, /private, local-first coding agent supervisor/i);
});
