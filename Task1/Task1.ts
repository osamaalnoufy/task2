const LOCATIONS = {
  CLUB: 0,
  H1: 5,
  H2: 10,
  H3: 25,
  H4: 30,
  H5: 45,
};

interface Person {
  id: number;
  name: string;
  locationKey: keyof typeof LOCATIONS;
}

const PEOPLE: Person[] = [
  { id: 1, name: "Person1", locationKey: "H1" },
  { id: 2, name: "Person2", locationKey: "H2" },
  { id: 3, name: "Person3", locationKey: "H3" },
  { id: 4, name: "Person4", locationKey: "H4" },
  { id: 5, name: "Person5", locationKey: "H5" },
];

function getDistance(point1: number, point2: number): number {
  return Math.abs(point1 - point2);
}

function findBestDriverForOne(
  sickPerson: Person,
  availableDrivers: Person[]
): string {
  const sickLocation = LOCATIONS[sickPerson.locationKey];
  const clubLocation = LOCATIONS.CLUB;

  let bestDriver: Person | null = null;
  let minTotalDistance = Infinity;

  const distanceClubToSick = getDistance(clubLocation, sickLocation);

  for (const driver of availableDrivers) {
    const driverLocation = LOCATIONS[driver.locationKey];

    const distanceSickToDriver = getDistance(sickLocation, driverLocation);
    const totalDistance = distanceClubToSick + distanceSickToDriver;

    if (totalDistance < minTotalDistance) {
      minTotalDistance = totalDistance;
      bestDriver = driver;
    }
  }

  return bestDriver
    ? `${bestDriver.name} (Total distance: ${minTotalDistance})`
    : "No drivers are available!";
}

const sickPerson1 = PEOPLE[2];
const drivers1 = PEOPLE.filter((p) => p.id !== sickPerson1.id);

console.log(`\n--- Case One: ${sickPerson1.name} Patient (H3) ---`);
const result1 = findBestDriverForOne(sickPerson1, drivers1);
console.log(`Best driver: ${result1}`);

function findBestDriverForTwo(
  sickPersonA: Person,
  sickPersonB: Person,
  availableDrivers: Person[]
): string {
  const clubLocation = LOCATIONS.CLUB;
  const locA = LOCATIONS[sickPersonA.locationKey];
  const locB = LOCATIONS[sickPersonB.locationKey];

  let bestDriver: Person | null = null;
  let minTotalDistance = Infinity;
  let bestRouteDescription = "";

  for (const driver of availableDrivers) {
    const locDriver = LOCATIONS[driver.locationKey];

    const dist1 =
      getDistance(clubLocation, locA) +
      getDistance(locA, locB) +
      getDistance(locB, locDriver);

    const dist2 =
      getDistance(clubLocation, locB) +
      getDistance(locB, locA) +
      getDistance(locA, locDriver);

    let currentMinDist: number;
    let currentRoute: string;

    if (dist1 <= dist2) {
      currentMinDist = dist1;
      currentRoute = `CLUB → ${sickPersonA.name} → ${sickPersonB.name} → ${driver.name}`;
    } else {
      currentMinDist = dist2;
      currentRoute = `CLUB → ${sickPersonB.name} → ${sickPersonA.name} → ${driver.name}`;
    }

    if (currentMinDist < minTotalDistance) {
      minTotalDistance = currentMinDist;
      bestDriver = driver;
      bestRouteDescription = currentRoute;
    }
  }

  return bestDriver
    ? `${bestDriver.name} He is the best (in the path: ${bestRouteDescription}، Total distance: ${minTotalDistance})`
    : "No drivers are available!";
}

const sickPersonA = PEOPLE[1];
const sickPersonB = PEOPLE[3];
const drivers2 = PEOPLE.filter(
  (p) => p.id !== sickPersonA.id && p.id !== sickPersonB.id
);

console.log(
  `\n--- The second case: ${sickPersonA.name} (H2) and ${sickPersonB.name} (H4) Two patients ---`
);
const result2 = findBestDriverForTwo(sickPersonA, sickPersonB, drivers2);
console.log(`Best driver and track: ${result2}`);
