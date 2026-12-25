import type { Earthquake } from "./bmkg_felt_utils.ts";
import oldData from "./earthquakes/bmkg_earthquakes_felt.json" with {
  type: "json",
};
import { writeJsonFile } from "./utils.ts";

const savePath = "./earthquakes/bmkg_earthquakes_felt.json";

// BMKG could return earthquake with the wrong coordinates.
// e.g. https://static.bmkg.go.id/20230118223523.mmi.jpg
// This earthquake has:
// - latitude, longitude: `-2.25, 1.39`, which is near Africa
// - rendered shakemap coordinates: "2.25S 1.39E"
// - locationInIndonesian: "Pusat gempa berada di laut 78 km Baratlaut Jayapura"
// - USGS coordinates: `-2.6854, 139.6674`
//   https://earthquake.usgs.gov/earthquakes/eventpage/us7000j59g
// Which make the coordinates erroneous because the longitude is wrong.
// The correct longitude from BMKG is unknown, 139 is not 78 km from Jayapura.
// So the only thing we will do here is to mark the earthquake as erroneous.
const WRONG_COORDINATES_EARTHQUAKE_ID = "20230118223523";

let affectedCount = 0;
const fixedData = (oldData as Array<Earthquake>).map((earthquake) => {
  if (earthquake.bmkgEarthquakeId === WRONG_COORDINATES_EARTHQUAKE_ID) {
    affectedCount += 1;
    return {
      ...earthquake,
      meta: {
        ...earthquake.meta,
        erroneousDataReason: "WRONG_COORDINATES",
      },
    };
  }

  return earthquake;
});

await writeJsonFile(savePath, fixedData);

console.log(`Updated ${affectedCount} row(s).`);
