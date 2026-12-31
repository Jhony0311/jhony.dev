import { describe, expect, it } from "vitest";
import { gardenEntries } from "../components/home/home-data";
import { gardenEntriesFor, localesForPath } from "./garden-availability";

describe("garden availability", () => {
  it("hides English-only entries on Spanish pages", () => {
    expect(gardenEntriesFor("es")).toEqual([]);
    expect(gardenEntriesFor("en")).toHaveLength(gardenEntries.length);
  });

  it("lists only English for an English-only garden entry path", () => {
    expect(localesForPath("/async-error-handling")).toEqual(["en"]);
    expect(localesForPath("/about")).toEqual(["es", "en"]);
  });
});
