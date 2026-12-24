import { describe, expect, test } from "vitest";
import { editDistance } from "../src/lib/search/distance.ts";
import { sharedFacts, tellApartBy, type Company } from "../src/lib/search/index.ts";
import { companies, find, numbers } from "./helpers.ts";

const top = (q: string) => find(q).results[0];

describe("company numbers", () => {
  const devgiri = "U52469TN2007PTC116303";
  test.each([
    ["exact", devgiri],
    ["lower case", devgiri.toLowerCase()],
    ["spaces and dashes", "U52469-TN 2007 PTC 116303"],
    ["pasted inside text", `CIN: ${devgiri}, Chennai`],
    ["buried in a long paste", `${"lorem ipsum ".repeat(30)} ${devgiri} end`],
  ])("%s", (_, q) => {
    expect(find(q).results).toHaveLength(1);
    expect(top(q)).toMatchObject({ rule: "number-exact", company: { number: devgiri } });
  });
  test.each([
    ["swapped digits", "U52469TN2007PTC116033"],
    ["letter O for zero", "U52469TN2O07PTC1163O3"],
    ["missing digit", "U52469TN2007PTC11633"],
  ])("%s is found, and labelled approximate", (_, q) => {
    expect(top(q)).toMatchObject({ rule: "number-typo", company: { number: devgiri } });
  });
  test("last six digits are enough", () => expect(numbers("116303")).toEqual([devgiri]));
  test("a number that isn't close to any finds nothing", () =>
    expect(numbers("U99999ZZ1900PTC999999")).toEqual([]));
});

describe("current names", () => {
  test("exact name", () =>
    expect(top("Quillon Trading Limited")).toMatchObject({
      rule: "name-exact", company: { number: "U18201KL2015PLC112193" },
    }));
  test.each(["Harbourly Foods Pvt. Ltd.", "HARBOURLY FOODS (P) LTD", "  harbourly   foods private limited "])(
    "suffix and punctuation: %s", (q) => {
      const exact = find(q).results.filter((r) => r.rule === "name-exact");
      expect(exact).toHaveLength(3);
      expect(new Set(exact.map((r) => r.company.name))).toEqual(new Set(["Harbourly Foods Private Limited"]));
    });
  test("exact name outranks its 'India' near-twin", () => {
    const names = find("Jaldhara Agro India Private Limited").results.map((r) => r.company.name);
    expect(names[0]).toBe("Jaldhara Agro India Private Limited");
    expect(names).toContain("Jaldhara Agro Private Limited");
  });
  test.each([
    ["one letter", "Quilon Trading", "Quillon Trading"],
    ["two words", "zefirus helthcare", "Zephyrus Healthcare"],
    ["split word", "blue peak software", "Bluepeak Software"],
    ["joined words", "bluepeaksoftware", "Bluepeak Software"],
    ["misspelt and unfinished", "Sahyadree foods", "Sahyadriya Foods"],
    ["misspelt suffix", "Girnar Chemicals Limted", "Girnar Chemicals"],
  ])("%s: %s", (_, q, expected) => expect(top(q)?.company.name).toContain(expected));
  test("part of a name", () => {
    const { results } = find("nilgir");
    expect(results.length).toBeGreaterThanOrEqual(15);
    expect(results.every((r) => /nilgirica/i.test(r.company.name + r.company.formerName))).toBe(true);
  });
  test("spelling guesses are left out when something matches properly", () =>
    expect(find("manthan logistics").results.every((r) => !r.rule.endsWith("-typo"))).toBe(true));
});

describe("former names", () => {
  test("a name that only exists as a former name", () => {
    expect(top("Quillon Foods Private Limited")).toMatchObject({
      rule: "former-exact",
      reason: "Exact former name: Quillon Foods Private Limited",
      company: { name: "Indrayani Foods Private Limited" },
    });
  });
  test("three companies once shared this name, one of them written as Pvt Ltd", () => {
    const r = find("Rangoliya Steels Private Limited").results.filter((x) => x.rule === "former-exact");
    expect(r.map((x) => x.company.number).sort()).toEqual(
      ["U15726GJ2024PTC157266", "U36548UP1993PTC155348", "U49853GJ1988PTC142196"]);
  });
  test("a name that is current for two companies and former for a third", () => {
    const r = find("Vasundhra Healthcare Private Limited").results.slice(0, 3);
    expect(r.map((x) => [x.rule, x.company.number])).toEqual([
      ["name-exact", "U80635KL2019PTC169733"],
      ["name-exact", "U69439KL2013PTC117536"],
      ["former-exact", "U42723KL2017PTC114385"],
    ]);
  });
  test("misspelt former name", () =>
    expect(top("Quilon Fods")).toMatchObject({ rule: "former-typo", company: { name: "Indrayani Foods Private Limited" } }));
});

describe("near-twins", () => {
  test("companies with one name stay separate, active and newest first", () => {
    const r = find("Indrayani Chemicals Private Limited").results.filter((x) => x.rule === "name-exact");
    expect(r.map((x) => [x.company.status, x.company.incorporated.slice(0, 4)])).toEqual([
      ["Active", "2014"], ["Active", "1991"], ["Amalgamated", "2004"],
    ]);
    expect(r[0]!.sharedName).toBe(3);
  });
});

describe("filters", () => {
  const q = "Manthan Logistics Private Limited";
  test("state, status and both", () => {
    expect(find(q, { states: ["Telangana"] }).results.every((r) => r.company.state === "Telangana")).toBe(true);
    expect(find(q, { statuses: ["Amalgamated"] }).results.every((r) => r.company.status === "Amalgamated")).toBe(true);
    expect(numbers(q, { states: ["Maharashtra"], statuses: ["Amalgamated"] })).toEqual(["U36240MH2012PTC125756"]);
  });
  test("says how many matches the filters are hiding", () => {
    const all = find(q).results.length;
    expect(find(q, { states: ["Gujarat"] })).toMatchObject({ results: [], hiddenByFilters: all, closest: [] });
  });
  test("filters alone list companies", () =>
    expect(numbers("", { statuses: ["Strike Off"] })).toHaveLength(85));
});

describe("unusual input", () => {
  test.each([["", "empty"], ["   \t ", "empty"], ["!!! --- ???", "unusable"], ["कंपनी", "unusable"], ["a ".repeat(500), "too-long"]])(
    "%j is %s", (q, kind) => expect(find(q)).toMatchObject({ query: { kind }, results: [], closest: [] }));
  test.each(["asdfghjkl", "qwerty zxcvb", "reliance industries"])("nothing for %s", (q) =>
    expect(find(q)).toMatchObject({ results: [], closest: [] }));
  test("one wrong word offers the closest companies, not a false match", () => {
    const r = find("devgiri chemicals group");
    expect(r.results).toEqual([]);
    expect(r.closest[0]).toMatchObject({ found: ["devgiri", "chemicals"], company: { name: "Devgiri Chemicals Private Limited" } });
  });
});

test("edit distance counts single-letter fixes", () => {
  expect(editDistance("agro", "agro", 2)).toBe(0);
  expect(editDistance("chemicals", "chemcials", 2)).toBe(1); // swap
  expect(editDistance("foods", "steels", 2)).toBe(Infinity); // gave up: too far
});

describe("clues typed with the name", () => {
  test.each([
    ["state", "devgiri chemicals tamil nadu", ["U82121TN2018PTC174117", "U52469TN2007PTC116303"]],
    ["misspelt state", "zefirus helthcare karnatka", ["U94503KA2024PTC130140", "U29338KA2014PTC124523", "U24696KA2011PTC105754"]],
    ["city", "manthan logistics in mumbai", ["U36240MH2012PTC125756"]],
    ["year", "devgiri chemicals 2007", ["U52469TN2007PTC116303"]],
    ["status", "manthan logistics maharashtra amalgamated", ["U36240MH2012PTC125756"]],
  ])("%s: %s", (_, q, expected) => expect(numbers(q)).toEqual(expected));
  test("a clue that fits nothing says so, and doesn't drop the name matches silently", () =>
    expect(find("manthan logistics gujarat")).toMatchObject({ results: [], hiddenByClues: 7 }));
  test("a clue alone lists companies", () => expect(numbers("kerala")).toHaveLength(52));
  test("clues never change a search that already matches a name", () => {
    for (const c of companies) expect(find(c.name).clues).toEqual([]);
  });
});

describe("telling twins apart", () => {
  test("picks the fewest facts", () => {
    const named = (n: string) => companies.filter((c) => c.name === n);
    expect(tellApartBy(named("Manthan Logistics Private Limited"))).toEqual(["year"]);
    const indrayani = named("Indrayani Chemicals Private Limited");
    expect(tellApartBy(indrayani)).toEqual(["year"]);
    expect(sharedFacts(indrayani)).toEqual(["state"]);
  });
  test("the facts it names really do separate every group of twins", () => {
    const value = { state: (c: Company) => c.state, year: (c: Company) => c.incorporated.slice(0, 4), status: (c: Company) => c.status };
    for (const name of new Set(companies.map((c) => c.name))) {
      const group = companies.filter((c) => c.name === name);
      if (group.length < 2) continue;
      const facts = tellApartBy(group);
      expect(facts.length, name).toBeGreaterThan(0);
      expect(new Set(group.map((c) => facts.map((f) => value[f](c)).join())).size, name).toBe(group.length);
    }
  });
});

test("name history counts who has the name now and who used to", () => {
  expect(find("Vasundhra Healthcare Private Limited").nameHistory).toEqual({ now: 2, before: 1, exact: true });
  expect(find("Quillon Foods Private Limited").nameHistory).toEqual({ now: 0, before: 1, exact: true });
  expect(find("Quillon Trading Limited").nameHistory).toMatchObject({ now: 1, before: 0 });
});
